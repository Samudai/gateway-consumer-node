import * as crypto from "crypto";

export const generateOTP = (member_id : string, timestamp: string) => {
  const combinedString = member_id + timestamp;

  const hashedResult = crypto.createHash('sha256').update(combinedString).digest('hex');

  const otp = hashedResult.slice(0, 6);

  return otp;
}