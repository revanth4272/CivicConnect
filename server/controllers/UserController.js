const supabase = require("../config/supabase");

const getAllUsers = async (req, res) => {

  try {

    const { search } = req.query;

    let query = supabase
      .from("users")
      .select("*")
      .order("created_at", {
        ascending: false
      });

    if (search) {

      query = query.ilike(
        "full_name",
        `%${search}%`
      );

    }

    const { data, error } = await query;

    if (error) {

      return res.status(400).json(error);

    }

    res.json(data);

  }

  catch (err) {

    res.status(500).json(err);

  }

};

const updateUserStatus = async (req, res) => {

  try {

    const { id } = req.params;

    const { status } = req.body;

    const { data, error } =
      await supabase
        .from("users")
        .update({ status })
        .eq("id", id)
        .select();

    if (error) {

      return res.status(400).json(error);

    }

    res.json(data);

  }

  catch (err) {

    res.status(500).json(err);

  }

};
/* ---------------- DEACTIVATE OWN ACCOUNT ---------------- */

const deactivateOwnAccount = async (req, res) => {
  try {
    const userId = req.user.id;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        message: "Password is required"
      });
    }

    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error || !user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const bcrypt = require("bcryptjs");

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(400).json({
        message: "Incorrect password"
      });
    }

    const { error: updateError } = await supabase
      .from("users")
      .update({
        status: "inactive"
      })
      .eq("id", userId);

    if (updateError) {
      return res.status(400).json(updateError);
    }

    res.json({
      success: true,
      message: "Account deactivated successfully"
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {

  getAllUsers,

  updateUserStatus,
  deactivateOwnAccount

};