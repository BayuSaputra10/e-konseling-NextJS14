import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import prisma from '@/lib/prisma';

interface JwtPayload {
  userId: number;
  email?: string;
  role?: string;
}

export async function GET(req: NextRequest) {
  const token = (await getToken({ req })) as JwtPayload | null;

  if (!token || typeof token.userId !== 'number') {
    return NextResponse.json({ error: 'Unauthorized or invalid token' }, { status: 401 });
  }

  try {
    const assessments = await prisma.assessment.findMany({
      where: {
        userId: token.userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(assessments);
  } catch (error) {
    console.error('Error fetching assessments:', error);
    return NextResponse.json({ error: 'Failed to fetch assessments' }, { status: 500 });
  }
}
