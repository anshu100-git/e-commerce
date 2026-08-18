const verifyEmail = (name, verificationLink) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email Verified</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;background:#f4f7fb;">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td align="center" style="background:#16a34a;padding:35px;">
              <div style="font-size:60px;">✅</div>
              <h1 style="margin:15px 0 0;color:#ffffff;font-size:32px;">
                Email Verified
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;color:#333333;">

              <h2 style="margin-top:0;">
                Congratulations! 🎉
              </h2>

              <p style="font-size:16px;line-height:28px;">
                Your email address has been successfully verified.
              </p>

              <p style="font-size:16px;line-height:28px;">
                Your account is now active, and you can securely access all the features available on our platform.
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:35px 0;">
                    <a href="http://localhost:1000/login"
                      style="
                        background:#2563eb;
                        color:#ffffff;
                        text-decoration:none;
                        padding:15px 35px;
                        border-radius:8px;
                        font-size:16px;
                        font-weight:bold;
                        display:inline-block;">
                      Login to Your Account
                    </a>
                  </td>
                </tr>
              </table>

              <hr style="border:none;border-top:1px solid #e5e7eb;margin:25px 0;">

              <p style="color:#666666;font-size:14px;line-height:24px;">
                If you did not perform this verification, please contact our support team immediately.
              </p>

              <p style="margin-top:35px;">
                Best Regards,<br>
                <strong>Your Company Team</strong>
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background:#f8fafc;padding:20px;font-size:13px;color:#777777;">
              © 2026 Your Company. All rights reserved.
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>`
};

module.exports = verifyEmail;