const supabase = require("../config/supabase");

// ------------------------------
// Get Updates for a Complaint
// ------------------------------

const getIssueUpdates = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("issue_updates")
      .select("*")
      .eq("complaint_id", id)
      .order("created_at", {
        ascending: true,
      });

    if (error) {
      return res.status(400).json(error);
    }

    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};

// ------------------------------
// Admin Adds New Update
// ------------------------------

const addIssueUpdate = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      update_message,
      expected_completion,
    } = req.body;

    // Verify complaint exists
    const { data: complaint } = await supabase
      .from("complaints")
      .select("id")
      .eq("id", id)
      .single();

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    const { data, error } = await supabase
      .from("issue_updates")
      .insert([
        {
          complaint_id: id,
          update_message,
          expected_completion,
        },
      ])
      .select();

    if (error) {
      console.log(error);
      return res.status(400).json(error);
    }

    res.status(201).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};

module.exports = {
  getIssueUpdates,
  addIssueUpdate,
};