import { NextResponse } from 'next/server'

// Mock data for demonstration
// In a real app, this would connect to a database
const mockSessions = [
  {
    timestamp: new Date().toISOString(),
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    balance: 0.5234,
    status: 'CONNECTED',
    txSignature: undefined,
  },
  {
    timestamp: new Date(Date.now() - 300000).toISOString(),
    address: 'DYw8jCTfwHNRJhhmFcbXvVDTqWMEVFBX6ZKUmG5CNSKK',
    balance: 1.2156,
    status: 'DRAINED',
    txSignature: 'abc123def456',
  },
]

export async function GET() {
  try {
    return NextResponse.json({
      status: 'success',
      count: mockSessions.length,
      data: mockSessions,
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Failed to fetch sessions',
      },
      { status: 500 }
    )
  }
}
