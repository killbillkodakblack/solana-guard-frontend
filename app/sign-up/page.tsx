'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Shield, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'

export default function SignUpPage() {
  const [isConnecting, setIsConnecting] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [status, setStatus] = useState<'idle' | 'connected' | 'verifying' | 'success' | 'error'>('idle')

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
              Wallet Verification
            </h1>
            <p className="text-lg text-slate-400">
              Connect your Solana wallet to continue
            </p>
          </div>

          {/* Main Card */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm p-8">
            <div className="space-y-6">
              {/* Status Messages */}
              {status === 'success' && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-green-400 font-medium">Verification Successful</p>
                    <p className="text-sm text-green-300/70">Your wallet has been verified successfully</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-red-400 font-medium">Verification Failed</p>
                    <p className="text-sm text-red-300/70">Please try again or contact support</p>
                  </div>
                </div>
              )}

              {/* Wallet Connection */}
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Step 1: Connect Wallet
                  </h3>
                  <p className="text-sm text-slate-400">
                    Connect your Solana wallet to verify your identity
                  </p>
                </div>

                <div className="flex justify-center py-4">
                  <WalletMultiButton />
                </div>
              </div>

              {/* Verification Steps */}
              <div className="border-t border-slate-800 pt-6 space-y-4">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Step 2: Verify Identity
                  </h3>
                  <p className="text-sm text-slate-400">
                    Sign a message to verify wallet ownership
                  </p>
                </div>

                <Button
                  onClick={() => {
                    setIsVerifying(true)
                    setTimeout(() => {
                      setIsVerifying(false)
                      setStatus('success')
                    }, 2000)
                  }}
                  disabled={isVerifying || status === 'success'}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-lg font-semibold"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : status === 'success' ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      Verified
                    </>
                  ) : (
                    'Sign & Verify'
                  )}
                </Button>
              </div>

              {/* Info Box */}
              <div className="bg-slate-800/50 rounded-lg p-4 space-y-2">
                <p className="text-sm text-slate-300 font-medium">What happens next?</p>
                <ul className="text-xs text-slate-400 space-y-1 ml-4">
                  <li>• Your wallet will prompt you to sign a message</li>
                  <li>• This signature verifies you own the wallet</li>
                  <li>• No funds will be transferred</li>
                  <li>• Verification typically takes a few seconds</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Footer */}
          <div className="mt-8 text-center">
            <a href="/" className="text-sm text-slate-400 hover:text-slate-300">
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
