'use client'

import React from 'react'
import { Heart, Settings, User, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: React.ReactNode
  variant?: 'default'
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen bg-sh-bg">
      {/* Header */}
      <header className="bg-sh-surface border-b border-sh-bg sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-sh-primary rounded-sh-md flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-sh-heading font-bold text-sh-text">SoundScribe Health</h1>
                <p className="text-xs text-sh-muted">Your AI Health Companion</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-sh-muted hover:text-sh-primary">
                <HelpCircle className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-sh-muted hover:text-sh-primary">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-sh-muted hover:text-sh-primary">
                <User className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-5 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-sh-surface border-t border-sh-bg mt-12">
        <div className="max-w-3xl mx-auto px-5 py-6">
          <div className="text-center">
            <p className="text-xs text-sh-muted mb-2">
              SoundScribe Health - Your AI Health Companion
            </p>
            <p className="text-xs text-sh-muted">
              Understand, Remember, Act on your health journey
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Subscription status component for the app shell
export function SubscriptionBanner({ 
  tier, 
  usageStats 
}: { 
  tier: 'free' | 'pro' | 'enterprise'
  usageStats?: {
    summariesUsed: number
    maxSummaries: number
    storageUsed: number
    maxStorage: number
  }
}) {
  if (tier === 'pro' || tier === 'enterprise') {
    return null // Don't show banner for paid tiers
  }

  const isNearLimit = usageStats && usageStats.summariesUsed >= usageStats.maxSummaries * 0.8

  return (
    <Card className={cn(
      "mb-6",
      isNearLimit && "border-yellow-200 bg-yellow-50"
    )}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-medium text-sh-text mb-1">
              {isNearLimit ? 'Usage Limit Approaching' : 'Free Plan'}
            </h3>
            <p className="text-xs text-sh-muted">
              {usageStats ? (
                <>
                  {usageStats.summariesUsed}/{usageStats.maxSummaries} summaries used this month
                </>
              ) : (
                'Limited to 2 summaries per month'
              )}
            </p>
          </div>
          
          <Button variant="accent" size="sm">
            Upgrade to Pro
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
