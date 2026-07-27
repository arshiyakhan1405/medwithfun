import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Yahan apne database schema ke hisab se data save karein
    // Jaise ki example ke taur par:
    const newOrder = await prisma.order.create({
      data: {
        // Apni fields yahan map karein (e.g., items, totalAmount, userId, etc.)
        amount: body.amount,
        status: body.status || 'Success',
        bookTitle: "FMGE SUCCESS BLUEPRINT",
      },
    });

    return NextResponse.json({ success: true, order: newOrder }, { status: 201 });
  } catch (error) {
    console.error('Error saving order:', error);
    return NextResponse.json({ success: false, error: 'Failed to save order' }, { status: 500 });
  }
}