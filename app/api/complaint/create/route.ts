import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyToken } from '@/lib/jwt';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded || typeof decoded === 'string' || !('id' in decoded)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const userId = (decoded as { id: number }).id;
    const { title, description, anonymous = false, urgent = false } = await req.json();

    if (!title || !description) {
      return NextResponse.json({ error: 'Title dan description wajib diisi' }, { status: 400 });
    }

    const complaint = await prisma.complaint.create({
      data: {
        title,
        description,
        anonymous,
        urgent,
        userId,
      },
    });

    return NextResponse.json(complaint);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal membuat pengaduan' }, { status: 500 });
  }
}
