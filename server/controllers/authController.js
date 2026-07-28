const supabase = require("../config/supabase");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { sendResetEmail } = require("../services/emailService");

/* ---------------- REGISTER ---------------- */

const register = async (req, res) => {
  try {
    let { full_name, email, phone, password } = req.body;

    if (!full_name || !email || !phone || !password) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    email = email.toLowerCase().trim();

    // Strong password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#])[A-Za-z\d@$!%*?&.#]{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character."
      });
    }

    // Check existing user
    const { data: existingUser, error: existingUserError } =
      await supabase
        .from("users")
        .select("id")
        .eq("email", email)
        .maybeSingle();

    if (existingUserError) {
      return res.status(500).json({
        message: "Unable to check existing account"
      });
    }

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create citizen account
    const { data: newUser, error } = await supabase
      .from("users")
      .insert([
        {
          full_name: full_name.trim(),
          email,
          phone: phone.trim(),
          password: hashedPassword,
          role: "citizen",
          status: "active"
        }
      ])
      .select("id, full_name, email, phone, role")
      .single();

    if (error) {
      return res.status(400).json({
        message: error.message
      });
    }

    // Create JWT immediately after registration
    const token = jwt.sign(
      {
        id: newUser.id,
        role: newUser.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // Return token + user information
    return res.status(201).json({
      success: true,
      message: "Registration Successful",
      token,
      user: {
        id: newUser.id,
        full_name: newUser.full_name,
        email: newUser.email,
        role: newUser.role
      }
    });

  } catch (err) {
    console.error("REGISTER ERROR:", err);

    return res.status(500).json({
      message: "Server Error"
    });
  }
};

/* ---------------- LOGIN ---------------- */

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data: users, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email.toLowerCase());

    if (error || users.length === 0) {
      return res.status(400).json({
        message: "Invalid Email"
      });
    }

    const user = users[0];
    if (user.status === "inactive") {
      return res.status(403).json({
        message: "Your account has been deactivated."
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Server Error"
    });
  }
};

/* ---------------- FORGOT PASSWORD ---------------- */

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const { data: user } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (!user) {
      return res.json({
        message: "If the email exists, a reset link has been sent."
      });
    }

    const token = crypto.randomBytes(32).toString("hex");

    const expiry = new Date(
      Date.now() + 15 * 60 * 1000
    );

    await supabase
      .from("users")
      .update({
        reset_token: token,
        reset_token_expiry: expiry,
      })
      .eq("id", user.id);

    const resetLink = `${process.env.CLIENT_URL}/reset-password/${token}`;

    await sendResetEmail(email, resetLink);

    res.json({
      message: "Password reset email sent."
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Something went wrong."
    });
  }
};

/* ---------------- RESET PASSWORD ---------------- */

const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        message: "Token and new password are required",
      });
    }

    // Password Validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#])[A-Za-z\d@$!%*?&.#]{8,}$/;

    if (!passwordRegex.test(newPassword)) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character.",
      });
    }

    // Find user by reset token
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("reset_token", token)
      .single();

    if (error || !user) {
      return res.status(400).json({
        message: "Invalid reset token",
      });
    }

    // Check expiry
    if (new Date(user.reset_token_expiry) < new Date()) {
      return res.status(400).json({
        message: "Reset link has expired",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password and clear token
    const { error: updateError } = await supabase
      .from("users")
      .update({
        password: hashedPassword,
        reset_token: null,
        reset_token_expiry: null,
      })
      .eq("id", user.id);

    if (updateError) {
      return res.status(400).json(updateError);
    }

    res.json({
      message: "Password reset successful",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword
};