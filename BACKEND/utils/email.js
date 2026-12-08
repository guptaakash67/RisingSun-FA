import { Verification_Email_Template, Welcome_Email_Template, Forgot_Password_Email_Template } from './emailTemplate.js';
import { transporter } from './sendEmail.js'

export const sendVerificationCode = async(email, verificationCode) => {
    try {
        const response = await transporter.sendMail({
            from: '"Rising-Sun Football Academy" <farisingsun@gmail.com>',
            to: email, // list of receivers
            subject: "Verify your email", // Subject line
            text: "Verify your email", // plain text body
            html: Verification_Email_Template.replace("{{verificationCode}}",verificationCode), // html body
        });
        console.log("Email send successfully", response)
    } catch (error) {
        console.log(error);
    }
}

export const sendWelcomeEmail=async(email,name)=>{
    try {
    const response=   await transporter.sendMail({
            from: '"Rising-Sun Football Academy" <farisingsun@gmail.com>',

            to: email, // list of receivers
            subject: "Welcome Email", // Subject line
            text: "Welcome Email", // plain text body
            html: Welcome_Email_Template.replace("{{name}}",name)
        })
        console.log('Email send Successfully',response)
    } catch (error) {
        console.log('Email error',error)
    }
}

export const sendForgotPasswordEmail = async (email, resetLink) => {
    try {
        const response = await transporter.sendMail({
            from: '"Rising-Sun Football Academy" <farisingsun@gmail.com>',
            to: email,
            subject: "Reset Your Password",
            text: "Reset your password",
            html: Forgot_Password_Email_Template.replace("{{resetLink}}", resetLink),
        });
        console.log("Forgot password email sent successfully", response);
    } catch (error) {
        console.log("Error sending forgot password email", error);
    }
};