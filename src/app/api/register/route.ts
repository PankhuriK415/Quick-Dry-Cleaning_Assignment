import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { username, password, name } = await request.json();

    if (!username || !password || !name) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { username },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'Username already exists' }, { status: 400 });
    }

    const user = await prisma.user.create({
      data: {
        username,
        password, // In a real app, hash this!
        name,
      },
    });

    const response = NextResponse.json({ success: true, user: { id: user.id, name: user.name } });
    response.cookies.set('auth-token', user.id, {
      path: '/',
      maxAge: 86400,
      httpOnly: false, // Set to true in real apps, but here we might need it in client
    });
    response.cookies.set('user-name', user.name, { path: '/', maxAge: 86400 });

    return response;
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
