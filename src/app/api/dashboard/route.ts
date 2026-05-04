import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const totalOrders = await prisma.order.count();
    
    const aggregations = await prisma.order.aggregate({
      _sum: {
        totalAmount: true,
      },
    });

    const totalRevenue = aggregations._sum.totalAmount || 0;

    const ordersPerStatusRaw = await prisma.order.groupBy({
      by: ['status'],
      _count: {
        status: true,
      },
    });

    const ordersPerStatus = ordersPerStatusRaw.reduce((acc: Record<string, number>, curr: any) => {
      acc[curr.status] = curr._count.status;
      return acc;
    }, {} as Record<string, number>);

    return NextResponse.json({
      totalOrders,
      totalRevenue,
      ordersPerStatus,
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
