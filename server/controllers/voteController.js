const supabase =
  require("../config/supabase");

const voteComplaint =
  async (req, res) => {

    try {

      const { complaint_id } =
        req.body;

      const { data: existingVote } =
        await supabase
          .from("votes")
          .select("*")
          .eq(
            "complaint_id",
            complaint_id
          )
          .eq(
            "user_id",
            req.user.id
          )
          .single();

      if (existingVote) {

        return res.status(400).json({
          message:
            "You already voted"
        });

      }

      const { error } =
        await supabase
          .from("votes")
          .insert([
            {
              complaint_id,
              user_id:
                req.user.id
            }
          ]);

      if (error) {
        return res
          .status(400)
          .json(error);
      }

      const { data: complaint } =
        await supabase
          .from("complaints")
          .select("vote_count")
          .eq("id", complaint_id)
          .single();

      await supabase
        .from("complaints")
        .update({
          vote_count:
            (complaint.vote_count || 0)
            + 1
        })
        .eq("id", complaint_id);

      res.json({
        message:
          "Vote recorded"
      });

    } catch (err) {

      res.status(500).json(err);

    }
  };

module.exports = {
  voteComplaint
};