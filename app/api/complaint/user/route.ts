import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyToken } from '@/lib/jwt';

interface JwtPayload {
  id: number;
  email: string;
  role: string;
}

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) 
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (
      !decoded ||
      typeof decoded === 'string' ||
      !('id' in decoded)
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const userPayload = decoded as JwtPayload;

    // Ambil complaint milik user yang login
    const complaints = await prisma.complaint.findMany({
      where: { userId: userPayload.id },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(complaints);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json({ error: 'Gagal ambil pengaduan user' }, { status: 500 });
  }
}
