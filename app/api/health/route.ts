import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'dummy-next-app',
    deployedBy: 'AI Deployment Agent',
  });
}
