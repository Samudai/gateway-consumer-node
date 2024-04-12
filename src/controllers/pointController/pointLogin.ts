import axios from 'axios';
import nodemailer from 'nodemailer';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { CreateSuccess } from '../../lib/helper/Responsehandler';
import { generateOTPWithoutMemberID } from '../../lib/otp';


export class PointLoginController {
    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const walletAddress: string = req.body.walletAddress;

            const result = await axios.post(`${process.env.SERVICE_DAO}/point/create`, {});

            new CreateSuccess(res, 'POINT SYSTEM', result);
        } catch (err: any) {
            next(new ErrorException(err, 'Error while creating Point System'));
        }
    };

    sendEmailVerificationMail = async (req: Request, res: Response, next: NextFunction) => {
        try {
          
            const otp = generateOTPWithoutMemberID();

            // Send OTP via email
            await this.sendEmail({
                to: 'vanshkapoor2001@gmail.com',
                subject: 'Your OTP',
                message: `<p>Your OTP is: <strong>${otp}</strong></p>`,
            });
       
            new CreateSuccess(res, 'Verication Mail', {"message" : "success"});
        } catch (err: any) {
            next(new ErrorException(err, 'Error sending Email Verification Mail'));
        }
    };

    sendEmail = async (options: any) => {
        let transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: 'monica14@ethereal.email', // generated ethereal user
                pass: 'wg6ubj6NdTshcGzdrn'  // generated ethereal password
            }
        });
    
        const mailOptions = {
            from: 'monica14@ethereal.email',
            to: options.to,
            subject: options.subject,
            html: options.message,
        };
    
        await transporter.sendMail(mailOptions);
    };
    

}
