import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyToken } from '@/lib/jwt';

interface JwtPayloadWithIsAdmin {
  isAdmin: boolean;
}

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (
      !decoded ||
      typeof decoded === 'string' ||
      !('isAdmin' in decoded)
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const userPayload = decoded as JwtPayloadWithIsAdmin;

    if (!userPayload.isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const complaints = await prisma.complaint.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(complaints);
  } catch {
    return NextResponse.json({ error: 'Gagal ambil semua pengaduan' }, { status: 500 });
  }
}
