import nodemailer from "nodemailer";
import chalk from "chalk";

export default async function generateEmail(to, subject, html) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL,
      to: to,
      subject: subject,
      html: html,
    };
    await transporter.sendMail(mailOptions);
  } catch (e) {
    console.log(chalk.redBright.bold("Error in generateEmail"),e);
  }
}
export const Account_Verification_OTP =(user , otp) =>{
    return`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Account Verification</h2>
        <p>Hello ${user},</p>
        <p>Your OTP for account verification is:</p>
        <div style="background: #f0f9ff; padding: 20px; text-align: center; margin: 20px 0;">
          <h1 style="color: #16a34a; font-size: 32px; margin: 0;">${otp}</h1>
        </div>
        <p>This OTP will expire in 24 hours.</p>
        <p>If you didn't request this verification, please ignore this email.</p>
        <br>
        <p>Best regards,<br>Urban Sports Team</p>
      </div>
    `
    //text: `Your OTP for account verification is ${otp}. Use this to verify your account. It expires in 24 hours.`,
  };

  export const Password_otp =(user , otp) =>{
    return`
         <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
           <h2 style="color: #dc2626;">Password Reset Request</h2>
           <p>Hello ${user.name},</p>
           <p>You requested to reset your password. Your OTP is:</p>
           <div style="background: #fef2f2; padding: 20px; text-align: center; margin: 20px 0; border: 2px solid #fecaca;">
             <h1 style="color: #dc2626; font-size: 32px; margin: 0;">${otp}</h1>
           </div>
           <p><strong>This OTP will expire in 15 minutes.</strong></p>
           <p>If you didn't request this password reset, please ignore this email or contact support if you have concerns.</p>
           <br>
           <p>Best regards,<br>UrbanSports Security Team</p>
         </div>
       `
    //text: `Your OTP for account verification is ${otp}. Use this to verify your account. It expires in 24 hours.`,
  };

  // const mailOptions = {
    //   from: process.env.SENDER_EMAIL,
    //   to: user.email,
    //   subject: "Password Reset OTP - UrbanSports",
    //   html: `
    //     <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    //       <h2 style="color: #dc2626;">Password Reset Request</h2>
    //       <p>Hello ${user.name},</p>
    //       <p>You requested to reset your password. Your OTP is:</p>
    //       <div style="background: #fef2f2; padding: 20px; text-align: center; margin: 20px 0; border: 2px solid #fecaca;">
    //         <h1 style="color: #dc2626; font-size: 32px; margin: 0;">${otp}</h1>
    //       </div>
    //       <p><strong>This OTP will expire in 15 minutes.</strong></p>
    //       <p>If you didn't request this password reset, please ignore this email or contact support if you have concerns.</p>
    //       <br>
    //       <p>Best regards,<br>TurfSpot Security Team</p>
    //     </div>
    //   `,
    //   text: `Your OTP to reset your password is ${otp}. It expires in 15 minutes. If you didn't request this, please ignore this email.`,
    // };

export const generateHTMLContent = (turfName, location,date,startTime,endTime,totalPrice, QRcode) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmation</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #4CAF50;
            color: white;
            text-align: center;
            padding: 20px;
            border-radius: 5px 5px 0 0;
        }
        .content {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 0 0 5px 5px;
        }
        h1 {
            margin: 0;
        }
        .info {
            margin-bottom: 15px;
        }
        .info strong {
            font-weight: bold;
            color: #4CAF50;
        }
        .qr-code {
            text-align: center;
            margin: 20px 0;
        }
        .qr-code img {
            max-width: 200px;
            height: auto;
        }
        .footer {
            text-align: center;
            margin-top: 20px;
            color: #777;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Booking Confirmation</h1>
    </div>
    <div class="content">
        <p>Your booking has been successful.</p>
        <div class="info">
            <p><strong>Turf Name:</strong> ${turfName}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Start Time:</strong> ${startTime}</p>
            <p><strong>End Time:</strong> ${endTime}</p>
            <p><strong>Total Price:</strong> ${totalPrice}</p>
        </div>
        <div class="qr-code">
            <img src="${QRcode}" alt="QR Code">
        </div>
        <p>Thank you for using our service.</p>
        <p>Best Regards,<br>Urban Sports</p>
    </div>
    <div class="footer">
        <p>This is an automated email. Please do not reply.</p>
    </div>
</body>
</html>
`;
};
