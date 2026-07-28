const supabase = require("../config/supabase");

const getMyVotes = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("votes")
      .select("complaint_id")
      .eq("user_id", req.user.id);

    if (error) {

      return res.status(400).json(error);

    }

    res.json(data);

  }

  catch (err) {

    res.status(500).json(err);

  }

};

module.exports = {

  getMyVotes

};