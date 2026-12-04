const nodemailer = require("nodemailer");
require('dotenv').config()
let sendemail=async (email,username)=>{
    // Create a transporter using SMTP

    let transporter = await nodemailer.createTransport
    ({
    service:'gmail' ,// use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user:'process.env.GMAILUSER',
        pass: 'process.env.GMAILPASS'
     }
    });

    // compose your message
    let message={
    from:'process.env.GMAILUSER' , // sender address
    to: email, // list of recipients
    subject: "ACCOUNT CREATION", // subject line
    text: `HI ,${username}YOUR ACCOUNT CREATED SUCCESFULLY`, // plain text body
    html: "<b>THANK YOU</b>", // HTML body
    }
    // send mail
    await transporter.sendMail(message)
    console.log("email sent")
}
module.exports=sendemail;

