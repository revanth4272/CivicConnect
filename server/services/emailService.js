const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendResetEmail = async (email, resetLink) => {
  try {
    const response = await resend.emails.send({
      from: "CivicConnect <onboarding@resend.dev>",
      to: email,
      subject: "Reset your CivicConnect Password",

      html: `
      <div style="background:#F4F7F3;padding:40px;font-family:Arial,sans-serif;">
        <div
          style="
            max-width:600px;
            margin:auto;
            background:white;
            padding:40px;
            border-radius:12px;
            box-shadow:0 4px 12px rgba(0,0,0,0.08);
          "
        >

          <h1
            style="
              color:#2D3A2E;
              margin-bottom:20px;
            "
          >
            CivicConnect
          </h1>

          <h2
            style="
              color:#2D3A2E;
              margin-bottom:20px;
            "
          >
            Reset Your Password
          </h2>

          <p
            style="
              color:#555;
              font-size:16px;
            "
          >
            Hello,
          </p>

          <p
            style="
              color:#555;
              font-size:16px;
              line-height:1.6;
            "
          >
            We received a request to reset your CivicConnect account password.
          </p>

          <p
            style="
              color:#555;
              font-size:16px;
              line-height:1.6;
            "
          >
            Click the button below to create a new password.
          </p>

          <div
            style="
              text-align:center;
              margin:40px 0;
            "
          >
            <a
              href="${resetLink}"
              style="
                background:#7A9B76;
                color:white;
                padding:15px 32px;
                border-radius:8px;
                text-decoration:none;
                font-size:16px;
                font-weight:bold;
                display:inline-block;
              "
            >
              Reset Password
            </a>
          </div>

          <p
            style="
              color:#555;
              font-size:15px;
              line-height:1.6;
            "
          >
            If the button above doesn't work, copy and paste the following URL into your browser:
          </p>

          <p
            style="
              word-break:break-all;
              color:#2563eb;
            "
          >
            ${resetLink}
          </p>

          <hr
            style="
              margin:40px 0;
              border:none;
              border-top:1px solid #ddd;
            "
          >

          <p
            style="
              color:#888;
              font-size:14px;
            "
          >
            This reset link will expire in <strong>15 minutes</strong>.
          </p>

          <p
            style="
              color:#888;
              font-size:14px;
            "
          >
            If you didn't request this password reset, you can safely ignore this email.
          </p>

          <p
            style="
              margin-top:35px;
              color:#2D3A2E;
              font-weight:bold;
            "
          >
            — Team CivicConnect
          </p>

        </div>
      </div>
      `,
    });

    console.log("========== EMAIL RESPONSE ==========");
    console.log(response);

    if (response.error) {
      throw new Error(response.error.message);
    }

    return response;

  } catch (err) {
    console.log("========== EMAIL ERROR ==========");
    console.log(err);
    throw err;
  }
};

module.exports = {
  sendResetEmail,
};