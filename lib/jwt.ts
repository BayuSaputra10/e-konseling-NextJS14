import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'secret_dummy';

export interface JwtPayload {
  id: number;
  email: string;
  role: 'pengguna' | 'admin';
}

// Validator role
export function isRole(value: string): value is 'pengguna' | 'admin' {
  return value === 'pengguna' || value === 'admin';
}

export function signToken(payload: JwtPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
}
