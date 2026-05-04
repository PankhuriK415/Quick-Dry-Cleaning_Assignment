import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('auth-token')?.value;

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const search = searchParams.get('search');

  const where: any = {};
  // Optional: Only show orders created by this user
  // where.userId = userId; 

  if (status) {
    where.status = status;
  }
  if (search) {
    where.OR = [
      { customerName: { contains: search } },
      { customerPhone: { contains: search } },
      { items: { some: { garmentType: { contains: search } } } },
    ];
  }

  try {
    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { items: true, user: { select: { name: true } } },
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('auth-token')?.value;

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { customerName, customerPhone, items } = body;

    const totalAmount = items.reduce((sum: number, item: any) => sum + (item.quantity * item.pricePerItem), 0);

    const estimatedDeliveryDate = new Date();
    estimatedDeliveryDate.setDate(estimatedDeliveryDate.getDate() + 3);

    const order = await prisma.order.create({
      data: {
        userId,
        customerName,
        customerPhone,
        totalAmount,
        estimatedDeliveryDate,
        items: {
          create: items.map((item: any) => ({
            garmentType: item.garmentType,
            quantity: Number(item.quantity),
            pricePerItem: Number(item.pricePerItem),
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
