'use client'

import React from 'react'
import { Play, Calendar, Clock, ChevronRight, FileText, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatRelativeTime, formatDuration, truncateText, cn } from '@/lib/utils'
import type { SummaryCardProps } from '@/types'

export function SummaryCard({
  summary,
  variant = 'withActions',
  onViewDetails,
  onPlayAudio
}: SummaryCardProps) {
  const hasActions = summary.extractedActions && summary.extractedActions.length > 0
  const completedActions = summary.extractedActions?.filter(action => action.status === 'completed').length || 0
  const totalActions = summary.extractedActions?.length || 0

  if (variant === 'compact') {
    return (
      <Card className="hover:shadow-sh-modal transition-shadow cursor-pointer" onClick={() => onViewDetails?.(summary.summaryId)}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  summary.processingStatus === 'completed' ? 'bg-green-500' :
                  summary.processingStatus === 'processing' ? 'bg-yellow-500' :
                  summary.processingStatus === 'failed' ? 'bg-red-500' : 'bg-gray-400'
                )} />
                <span className="text-xs text-sh-muted">
                  {formatRelativeTime(summary.createdAt)}
                </span>
              </div>
              
              <p className="text-sm text-sh-text line-clamp-2 mb-2">
                {truncateText(summary.summaryText, 120)}
              </p>
              
              {hasActions && (
                <div className="flex items-center space-x-2 text-xs text-sh-muted">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{completedActions}/{totalActions} actions completed</span>
                </div>
              )}
            </div>
            
            <ChevronRight className="w-4 h-4 text-sh-muted ml-2 flex-shrink-0" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="hover:shadow-sh-modal transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <div className={cn(
                "w-3 h-3 rounded-full",
                summary.processingStatus === 'completed' ? 'bg-green-500' :
                summary.processingStatus === 'processing' ? 'bg-yellow-500 animate-pulse' :
                summary.processingStatus === 'failed' ? 'bg-red-500' : 'bg-gray-400'
              )} />
              <span className="text-sm font-medium text-sh-text">
                {summary.processingStatus === 'completed' ? 'Summary Ready' :
                 summary.processingStatus === 'processing' ? 'Processing...' :
                 summary.processingStatus === 'failed' ? 'Processing Failed' : 'Pending'}
              </span>
            </div>
            
            <div className="flex items-center space-x-4 text-xs text-sh-muted">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{formatRelativeTime(summary.createdAt)}</span>
              </div>
            </div>
          </div>
          
          {onPlayAudio && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPlayAudio(summary.recordId)}
              className="text-sh-muted hover:text-sh-primary"
            >
              <Play className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        {summary.processingStatus === 'completed' ? (
          <>
            <div className="mb-4">
              <h4 className="text-sm font-medium text-sh-text mb-2">Summary</h4>
              <p className="text-sm text-sh-muted leading-relaxed">
                {summary.summaryText}
              </p>
            </div>
            
            {hasActions && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-sh-text">Action Items</h4>
                  <span className="text-xs text-sh-muted">
                    {completedActions}/{totalActions} completed
                  </span>
                </div>
                
                <div className="space-y-2">
                  {summary.extractedActions.slice(0, 3).map((action, index) => (
                    <div key={action.actionId} className="flex items-start space-x-2">
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0",
                        action.status === 'completed' ? 'bg-green-500' :
                        action.status === 'in-progress' ? 'bg-blue-500' :
                        action.status === 'overdue' ? 'bg-red-500' : 'bg-gray-400'
                      )} />
                      <p className="text-xs text-sh-muted leading-relaxed">
                        {truncateText(action.actionText, 80)}
                      </p>
                    </div>
                  ))}
                  
                  {summary.extractedActions.length > 3 && (
                    <p className="text-xs text-sh-muted italic">
                      +{summary.extractedActions.length - 3} more actions
                    </p>
                  )}
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-between pt-2 border-t border-sh-bg">
              <div className="flex items-center space-x-4 text-xs text-sh-muted">
                {hasActions && (
                  <div className="flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{totalActions} action{totalActions !== 1 ? 's' : ''}</span>
                  </div>
                )}
              </div>
              
              {onViewDetails && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewDetails(summary.summaryId)}
                  className="text-sh-primary hover:text-sh-primary/80 h-auto p-1"
                >
                  <span className="text-xs mr-1">View Details</span>
                  <ChevronRight className="w-3 h-3" />
                </Button>
              )}
            </div>
          </>
        ) : summary.processingStatus === 'processing' ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-sh-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-sh-muted">Processing your audio recording...</p>
              <p className="text-xs text-sh-muted mt-1">This usually takes 1-2 minutes</p>
            </div>
          </div>
        ) : summary.processingStatus === 'failed' ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-4 h-4 text-red-600" />
              </div>
              <p className="text-sm text-red-600 font-medium">Processing Failed</p>
              <p className="text-xs text-sh-muted mt-1">Please try uploading again</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="w-8 h-8 bg-sh-bg rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-4 h-4 text-sh-muted" />
              </div>
              <p className="text-sm text-sh-muted">Waiting to process...</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
