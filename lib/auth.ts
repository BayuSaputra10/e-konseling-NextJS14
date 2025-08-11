import jwt from 'jsonwebtoken';
export const signToken = (payload: string | object | Buffer<ArrayBufferLike>) => jwt.sign(payload, process.env.NEXTAUTH_SECRET!, { expiresIn: '7d' });
export const verifyToken = (token: string) => jwt.verify(token, process.env.NEXTAUTH_SECRET!);
