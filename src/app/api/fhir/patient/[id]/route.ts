// GET /api/fhir/patient/:id
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  // Proxy to Oracle FHIR Sandbox
  return NextResponse.json({ message: `Patient detail for ${params.id}` });
}
