import axios from 'axios';
import { generateOTPWithoutMemberID } from './otp';
import nodemailer from 'nodemailer';

export const sendEmailVerificationMail = async (memberId: string, tomail: string) => {
    try {
        const otp = generateOTPWithoutMemberID();

        const result = await axios.post(`${process.env.SERVICE_POINT}/member/update/verificationcode`, {
            member_id: memberId,
            email_verification_code: otp,
        });

        let transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'vanshkapoor1408@gmail.com',
                pass: 'epkz byeg ofck ahvo',
            },
        });

        const mailOptions = {
            from: 'vanshkapoor1408@gmail.com',
            to: tomail,
            subject: 'Your OTP',
            html: `<p>Your OTP is: <strong>${otp}</strong></p>`,
        };

        await transporter.sendMail(mailOptions);

        return true;
    } catch (err: any) {
        return err;
    }
};
