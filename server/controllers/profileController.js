const supabase = require("../config/supabase");
const bcrypt = require("bcryptjs");

/* =====================================================
   GET PROFILE
===================================================== */

const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    // -----------------------------------------
    // Get user information
    // -----------------------------------------

    const {
      data: user,
      error: userError
    } = await supabase
      .from("users")
      .select(`
        id,
        full_name,
        email,
        phone,
        aadhaar_last4,
        role,
        address,
        ward,
        avatar_url,
        created_at
      `)
      .eq("id", userId)
      .limit(1)
      .maybeSingle();

    if (userError) {
      return res.status(400).json({
        message: userError.message
      });
    }

    if (!user) {
      return res.status(404).json({
        message: "User profile not found."
      });
    }

    // -----------------------------------------
    // Complaints Count
    // -----------------------------------------

    const {
      count: complaintsCount,
      error: complaintsError
    } = await supabase
      .from("complaints")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("created_by", userId);

    if (complaintsError) {
      console.error("Complaints Count Error:", complaintsError);
    }

    // -----------------------------------------
    // Votes Count
    // -----------------------------------------

    const {
      count: votesCount,
      error: votesError
    } = await supabase
      .from("votes")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("user_id", userId);

    if (votesError) {
      console.error("Votes Count Error:", votesError);
    }

    // -----------------------------------------
    // Donations Total
    // -----------------------------------------

    const {
      data: donations,
      error: donationsError
    } = await supabase
      .from("donations")
      .select("amount")
      .eq("user_id", userId);

    if (donationsError) {
      console.error("Donations Error:", donationsError);
    }

    const donationsTotal =
      donations?.reduce(
        (sum, donation) =>
          sum + Number(donation.amount || 0),
        0
      ) || 0;

    // -----------------------------------------
    // Final Response
    // -----------------------------------------

    res.json({
      ...user,
      complaints_count: complaintsCount || 0,
      votes_count: votesCount || 0,
      donations_total: donationsTotal
    });

  } catch (err) {
    console.error("GET PROFILE ERROR:", err);

    res.status(500).json({
      message: "Unable to load profile."
    });
  }
};


/* =====================================================
   UPDATE PROFILE
===================================================== */

const updateProfile = async (req, res) => {
  try {
    const {
      full_name,
      phone,
      address,
      ward,
      avatar_url
    } = req.body;

    const {
      data,
      error
    } = await supabase
      .from("users")
      .update({
        full_name,
        phone,
        address,
        ward,
        avatar_url
      })
      .eq("id", req.user.id)
      .select(`
        id,
        full_name,
        email,
        phone,
        aadhaar_last4,
        role,
        address,
        ward,
        avatar_url,
        created_at
      `)
      .single();

    if (error) {
      console.error("UPDATE PROFILE ERROR:", error);

      return res.status(400).json({
        message: error.message
      });
    }

    res.json(data);

  } catch (err) {
    console.error("UPDATE PROFILE SERVER ERROR:", err);

    res.status(500).json({
      message: "Unable to update profile."
    });
  }
};


/* =====================================================
   CHANGE PASSWORD
===================================================== */

const changePassword = async (req, res) => {
  try {
    const {
      oldPassword,
      newPassword
    } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const {
      data: user,
      error
    } = await supabase
      .from("users")
      .select("id, password")
      .eq("id", req.user.id)
      .single();

    if (error || !user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const validPassword =
      await bcrypt.compare(
        oldPassword,
        user.password
      );

    if (!validPassword) {
      return res.status(400).json({
        message: "Current password is incorrect"
      });
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#])[A-Za-z\d@$!%*?&.#]{8,}$/;

    if (!passwordRegex.test(newPassword)) {
      return res.status(400).json({
        message:
          "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character."
      });
    }

    const hashedPassword =
      await bcrypt.hash(newPassword, 10);

    const {
      error: updateError
    } = await supabase
      .from("users")
      .update({
        password: hashedPassword
      })
      .eq("id", req.user.id);

    if (updateError) {
      return res.status(400).json({
        message: updateError.message
      });
    }

    res.json({
      message: "Password updated successfully"
    });

  } catch (err) {
    console.error("CHANGE PASSWORD ERROR:", err);

    res.status(500).json({
      message: "Unable to change password."
    });
  }
};


/* =====================================================
   UPLOAD AVATAR
===================================================== */

const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No image file provided"
      });
    }

    const userId = req.user.id;

    const fileExt =
      req.file.originalname
        .split(".")
        .pop()
        .toLowerCase();

    const fileName =
      `${userId}-${Date.now()}.${fileExt}`;

    const filePath =
      `avatars/${fileName}`;

    // -----------------------------------------
    // Upload image
    // -----------------------------------------

    const {
      error: uploadError
    } = await supabase.storage
      .from("profiles")
      .upload(
        filePath,
        req.file.buffer,
        {
          contentType: req.file.mimetype,
          upsert: true
        }
      );

    if (uploadError) {
      console.error(
        "AVATAR UPLOAD ERROR:",
        uploadError
      );

      return res.status(400).json({
        message: uploadError.message
      });
    }

    // -----------------------------------------
    // Get Public URL
    // -----------------------------------------

    const {
      data: publicUrlData
    } = supabase.storage
      .from("profiles")
      .getPublicUrl(filePath);

    const publicUrl =
      publicUrlData.publicUrl;

    // -----------------------------------------
    // Save URL in users table
    // -----------------------------------------

    const {
      error: dbError
    } = await supabase
      .from("users")
      .update({
        avatar_url: publicUrl
      })
      .eq("id", userId);

    if (dbError) {
      console.error(
        "AVATAR DATABASE ERROR:",
        dbError
      );

      return res.status(400).json({
        message: dbError.message
      });
    }

    res.json({
      avatar_url: publicUrl
    });

  } catch (err) {
    console.error(
      "UPLOAD AVATAR SERVER ERROR:",
      err
    );

    res.status(500).json({
      message: "Unable to upload profile image."
    });
  }
};


/* =====================================================
   EXPORTS
===================================================== */

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  uploadAvatar
};