// POST/PUT/DELETE for patient (mock)
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  return NextResponse.json({ message: 'Mock patient created' });
}

export async function PUT(req: NextRequest) {
  return NextResponse.json({ message: 'Mock patient updated' });
}

export async function DELETE(req: NextRequest) {
  return NextResponse.json({ message: 'Mock patient deleted' });
}
