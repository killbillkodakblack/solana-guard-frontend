'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Shield, CheckCircle2 } from 'lucide-react'

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Shield className="w-16 h-16 text-blue-500" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Compliance Verification
            </h1>
            <p className="text-lg text-slate-400">
              Partnership Portal
            </p>
          </div>

          {/* Main Card */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm p-8">
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-white mb-3">
                  Secure Identity Verification
                </h2>
                <p className="text-slate-400">
                  Required for partner payouts and compliance
                </p>
              </div>

              <div className="space-y-4 py-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Secure Wallet Connection</p>
                    <p className="text-sm text-slate-400">Connect your Solana wallet for verification</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Identity Verification</p>
                    <p className="text-sm text-slate-400">Verify your identity for compliance purposes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Fast Processing</p>
                    <p className="text-sm text-slate-400">Quick verification for immediate access</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button 
                  onClick={() => router.push('/sign-up')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-lg font-semibold"
                >
                  Begin Verification
                </Button>
              </div>

              <p className="text-xs text-center text-slate-500 mt-6">
                By proceeding, you agree to our terms of service and privacy policy.
                Your information is encrypted and secure.
              </p>
            </div>
          </Card>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-slate-500">
            <p>Questions? Contact support@partnership.io</p>
          </div>
        </div>
      </div>
    </div>
  )
}
