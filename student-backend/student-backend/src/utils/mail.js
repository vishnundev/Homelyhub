// src/utils/mail.js

import Mailgen from 'mailgen';
import nodemailer from 'nodemailer';

const sendMail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: 'default',
        product: {
            name: 'Homely Hub',
            link: 'https://homelyhub.vercel.com' // Your production link
        }
    });

    const emailBody = mailGenerator.generate(options.mailGenContent);
    const emailText = mailGenerator.generatePlaintext(options.mailGenContent);

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    });

    const mailOptions = {
        from: '"Homely Hub" <hello@homelyhub.in>',
        to: options.email,
        subject: options.subject,
        text: emailText,
        html: emailBody
    };

    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Email failed to send:', error);
        // In a real app, you might want to re-throw the error or handle it differently
    }
};

const forgotPasswordMailGenContent = (name, resetURL) => {
    return {
        body: {
            name: name,
            intro: 'Welcome to Homely Hub! We received a request to reset your password.',
            action: {
                instructions: 'To reset your password, please click the button below:',
                button: {
                    color: '#0e8b53', // A green color to match your theme
                    text: 'Reset Your Password',
                    link: resetURL
                }
            },
            outro: 'If you did not request a password reset, no further action is required on your part.'
        }
    };
};

export {
    sendMail,
    forgotPasswordMailGenContent
};