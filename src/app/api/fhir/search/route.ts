// GET /api/fhir/search?name=...
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  // Proxy to Oracle FHIR Sandbox
  return NextResponse.json({ message: 'Search patients by name' });
}
