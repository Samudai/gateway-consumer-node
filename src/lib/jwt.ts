import jwt from 'jsonwebtoken';

export const generateJWT = (wallet_address: string, member_id: string) => {
  return jwt.sign(
    {
      wallet_address,
      member_id,
    },
    process.env.JWT_KEY!
  );
};
