const supabase = require("../config/supabase");

const getMyNotifications = async (req, res) => {
  try {

    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", req.user.id)
      .order("created_at", {
        ascending: false
      });

    if (error) {
      return res.status(400).json(error);
    }

    res.json(data);

  } catch (err) {
    res.status(500).json(err);
  }
};

const markAsRead = async (req, res) => {

  try {

    const { id } = req.params;

    const { data, error } = await supabase
      .from("notifications")
      .update({
        is_read: true
      })
      .eq("id", id)
      .select();

    if (error) {
      return res.status(400).json(error);
    }

    res.json(data);

  } catch (err) {
    res.status(500).json(err);
  }

};

module.exports = {
  getMyNotifications,
  markAsRead
};