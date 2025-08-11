import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import prisma from '@/lib/prisma';

interface JwtPayload {
  userId: number;
  email?: string;
  role?: string;
}

export async function POST(req: NextRequest) {
  const token = (await getToken({ req })) as JwtPayload | null;

  if (!token || typeof token.userId !== 'number') {
    return NextResponse.json({ error: 'Unauthorized or invalid token' }, { status: 401 });
  }

  const body = await req.json();
  const { resultJson, scoreD, scoreA, scoreS } = body;

  try {
    const assessment = await prisma.assessment.create({
      data: {
        userId: token.userId, // pastikan ini number
        resultJson,
        scoreD,
        scoreA,
        scoreS,
      },
    });
    return NextResponse.json(assessment);
  } catch (error) {
    console.error('Error creating assessment:', error);
    return NextResponse.json({ error: 'Failed to create assessment' }, { status: 500 });
  }
}
