const registerConfirmationEmail = (name, verificationLink) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirm Your Registration</title>
</head>

<body style="margin:0;padding:0;background-color:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;background:#f4f7fb;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,0.08);">

    <!-- Header -->
    <tr>
        <td align="center" style="background:#2563EB;padding:35px;">
            <div style="font-size:60px;">🎉</div>
            <h1 style="margin:15px 0 0;color:#ffffff;font-size:30px;">
                Registration Successful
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
                Thank you for registering with us! Your account has been created successfully.
            </p>

            <p>
                To activate your account and complete the registration process, please verify your email address by clicking the button below.
            </p>

            <div style="text-align:center;margin:35px 0;">
                <a href="${verificationLink}"
                   style="background:#2563EB;
                          color:#ffffff;
                          text-decoration:none;
                          padding:15px 35px;
                          border-radius:8px;
                          font-size:16px;
                          font-weight:bold;
                          display:inline-block;">
                    Verify My Email
                </a>
            </div>

            <p>
                If the button doesn't work, copy and paste the following link into your browser:
            </p>

            <p style="word-break:break-all;color:#2563EB;">
                ${verificationLink}
            </p>

            <hr style="border:none;border-top:1px solid #e5e7eb;margin:30px 0;">

            <p style="font-size:14px;color:#666;">
                ⏰ This verification link will expire in <strong>15 minutes</strong>.
            </p>

            <p style="font-size:14px;color:#666;">
                If you did not create this account, you can safely ignore this email.
            </p>

            <br>

            <strong>Best Regards,</strong><br>
            <strong>Your Store Team</strong>

        </td>
    </tr>

    <!-- Footer -->
    <tr>
        <td align="center" style="background:#F9FAFB;padding:20px;color:#777777;font-size:13px;">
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

module.exports = registerConfirmationEmail;