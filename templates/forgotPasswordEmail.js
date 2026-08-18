const forgotPasswordEmail = (name, resetPasswordLink) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your Password</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;background:#f4f7fb;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">

    <!-- Header -->
    <tr>
        <td align="center" style="background:#dc2626;padding:35px;">
            <div style="font-size:60px;">🔒</div>
            <h1 style="margin:15px 0 0;color:#ffffff;font-size:30px;">
                Password Reset Request
            </h1>
        </td>
    </tr>

    <!-- Body -->
    <tr>
        <td style="padding:40px;color:#333333;line-height:1.8;">

            <h2 style="margin-top:0;">
                Hello ${name},
            </h2>

            <p>
                We received a request to reset the password for your account.
            </p>

            <p>
                Click the button below to create a new password.
            </p>

            <div style="text-align:center;margin:35px 0;">
                <a href="${resetPasswordLink}"
                   style="
                        background:#dc2626;
                        color:#ffffff;
                        text-decoration:none;
                        padding:15px 35px;
                        border-radius:8px;
                        font-size:16px;
                        font-weight:bold;
                        display:inline-block;">
                    Reset Password
                </a>
            </div>

            <p>
                If the button doesn't work, copy and paste this link into your browser:
            </p>

            <p style="word-break:break-all;color:#2563eb;">
                ${resetPasswordLink}
            </p>

            <hr style="border:none;border-top:1px solid #e5e7eb;margin:30px 0;">

            <p style="font-size:14px;color:#666;">
                ⏰ This password reset link will expire in <strong>15 minutes</strong>.
            </p>

            <p style="font-size:14px;color:#666;">
                If you did not request a password reset, you can safely ignore this email. Your password will remain unchanged.
            </p>

            <p style="font-size:14px;color:#666;">
                For your security, never share this link with anyone.
            </p>

            <br>

            <strong>Best Regards,</strong><br>
            <strong>Your Store Team</strong>

        </td>
    </tr>

    <!-- Footer -->
    <tr>
        <td align="center" style="background:#f9fafb;padding:20px;color:#777777;font-size:13px;">
            © ${new Date().getFullYear()} Your Store. All Rights Reserved.
        </td>
    </tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;
};

module.exports = forgotPasswordEmail;