'use client'

import React, { useState, useEffect } from 'react'
import { AppShell, SubscriptionBanner } from '@/components/AppShell'
import { AudioUploader } from '@/components/AudioUploader'
import { SummaryCard } from '@/components/SummaryCard'
import { ActionItem } from '@/components/ActionItem'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, FileText, CheckSquare, Archive, Plus, Search } from 'lucide-react'
import { generateId } from '@/lib/utils'
import type { Summary, ActionPlanItem, User } from '@/types'

// Mock data for demonstration
const mockUser: User = {
  userId: 'user-123',
  farcasterId: 'farcaster-456',
  email: 'user@example.com',
  subscriptionTier: 'free',
  createdAt: new Date('2024-01-01')
}

const mockSummaries: Summary[] = [
  {
    summaryId: 'summary-1',
    recordId: 'record-1',
    userId: 'user-123',
    transcription: 'Doctor discussed blood pressure medication and recommended lifestyle changes...',
    summaryText: 'Your doctor reviewed your recent blood work and noted that your cholesterol levels have improved since your last visit. However, your blood pressure remains slightly elevated. The doctor has prescribed a new medication (Lisinopril 10mg) to help manage this. Additionally, they emphasized the importance of reducing sodium intake and incorporating 30 minutes of moderate exercise daily.',
    extractedActions: [
      {
        actionId: 'action-1',
        summaryId: 'summary-1',
        userId: 'user-123',
        actionText: 'Take Lisinopril 10mg once daily in the morning',
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
        status: 'pending',
        createdAt: new Date(),
        priority: 'high',
        category: 'medication'
      },
      {
        actionId: 'action-2',
        summaryId: 'summary-1',
        userId: 'user-123',
        actionText: 'Reduce daily sodium intake to less than 2300mg',
        status: 'in-progress',
        createdAt: new Date(),
        priority: 'medium',
        category: 'lifestyle'
      },
      {
        actionId: 'action-3',
        summaryId: 'summary-1',
        userId: 'user-123',
        actionText: 'Schedule follow-up appointment in 3 months',
        dueDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        status: 'pending',
        createdAt: new Date(),
        priority: 'medium',
        category: 'appointment'
      }
    ],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    processingStatus: 'completed'
  },
  {
    summaryId: 'summary-2',
    recordId: 'record-2',
    userId: 'user-123',
    transcription: 'Annual physical exam discussion...',
    summaryText: 'Your annual physical exam results show overall good health. Your doctor noted that your weight has remained stable and your heart rate and blood pressure are within normal ranges. They recommended continuing your current exercise routine and maintaining a balanced diet. A few minor recommendations were made for preventive care.',
    extractedActions: [
      {
        actionId: 'action-4',
        summaryId: 'summary-2',
        userId: 'user-123',
        actionText: 'Schedule mammogram appointment',
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: 'completed',
        createdAt: new Date(),
        priority: 'medium',
        category: 'appointment'
      }
    ],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    processingStatus: 'completed'
  }
]

export default function HomePage() {
  const [summaries, setSummaries] = useState<Summary[]>(mockSummaries)
  const [isUploading, setIsUploading] = useState(false)
  const [activeTab, setActiveTab] = useState('upload')

  // Get all action items from summaries
  const allActions = summaries.flatMap(summary => summary.extractedActions || [])
  const pendingActions = allActions.filter(action => action.status === 'pending' || action.status === 'in-progress')
  const completedActions = allActions.filter(action => action.status === 'completed')

  const handleAudioUpload = async (file: File) => {
    setIsUploading(true)
    
    try {
      // Simulate API call to upload and process audio
      console.log('Uploading file:', file.name)
      
      // Create a new summary with processing status
      const newSummary: Summary = {
        summaryId: generateId(),
        recordId: generateId(),
        userId: mockUser.userId,
        transcription: '',
        summaryText: '',
        extractedActions: [],
        createdAt: new Date(),
        processingStatus: 'processing'
      }
      
      setSummaries(prev => [newSummary, ...prev])
      
      // Simulate processing delay
      setTimeout(() => {
        setSummaries(prev => prev.map(summary => 
          summary.summaryId === newSummary.summaryId 
            ? {
                ...summary,
                transcription: 'Simulated transcription of the uploaded audio file...',
                summaryText: 'This is a simulated summary of your doctor visit. In a real implementation, this would be generated by AI based on the audio transcription.',
                extractedActions: [
                  {
                    actionId: generateId(),
                    summaryId: newSummary.summaryId,
                    userId: mockUser.userId,
                    actionText: 'Follow up on test results in 2 weeks',
                    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
                    status: 'pending',
                    createdAt: new Date(),
                    priority: 'medium',
                    category: 'monitoring'
                  }
                ],
                processingStatus: 'completed'
              }
            : summary
        ))
        setActiveTab('summaries')
      }, 3000)
      
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleActionStatusChange = async (actionId: string, newStatus: ActionPlanItem['status']) => {
    setSummaries(prev => prev.map(summary => ({
      ...summary,
      extractedActions: summary.extractedActions?.map(action =>
        action.actionId === actionId ? { ...action, status: newStatus } : action
      ) || []
    })))
  }

  const handleViewSummaryDetails = (summaryId: string) => {
    console.log('View summary details:', summaryId)
    // In a real app, this would navigate to a detailed view
  }

  const handlePlayAudio = (recordId: string) => {
    console.log('Play audio:', recordId)
    // In a real app, this would play the audio file
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Subscription Banner for Free Users */}
        <SubscriptionBanner 
          tier={mockUser.subscriptionTier}
          usageStats={{
            summariesUsed: 1,
            maxSummaries: 2,
            storageUsed: 0.1,
            maxStorage: 1
          }}
        />

        {/* Welcome Section */}
        <div className="text-center py-8">
          <h1 className="text-sh-display text-sh-text mb-4">
            Welcome to SoundScribe Health
          </h1>
          <p className="text-sh-body text-sh-muted max-w-2xl mx-auto">
            Transform your doctor visits into actionable insights. Upload audio recordings 
            to get AI-powered summaries and personalized health action plans.
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="upload" className="flex items-center space-x-2">
              <Upload className="w-4 h-4" />
              <span>Upload</span>
            </TabsTrigger>
            <TabsTrigger value="summaries" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Summaries</span>
            </TabsTrigger>
            <TabsTrigger value="actions" className="flex items-center space-x-2">
              <CheckSquare className="w-4 h-4" />
              <span>Actions</span>
            </TabsTrigger>
            <TabsTrigger value="archive" className="flex items-center space-x-2">
              <Archive className="w-4 h-4" />
              <span>Archive</span>
            </TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-sh-primary" />
                  <span>Upload Doctor Visit Recording</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AudioUploader
                  onUpload={handleAudioUpload}
                  isUploading={isUploading}
                  maxFileSize={50}
                />
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-sh-primary mb-1">
                    {summaries.length}
                  </div>
                  <div className="text-sm text-sh-muted">Total Summaries</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-sh-accent mb-1">
                    {pendingActions.length}
                  </div>
                  <div className="text-sm text-sh-muted">Pending Actions</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {completedActions.length}
                  </div>
                  <div className="text-sm text-sh-muted">Completed Actions</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Summaries Tab */}
          <TabsContent value="summaries" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sh-heading text-sh-text">Your Health Summaries</h2>
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>

            {summaries.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileText className="w-12 h-12 text-sh-muted mx-auto mb-4" />
                  <h3 className="text-sh-heading text-sh-text mb-2">No summaries yet</h3>
                  <p className="text-sh-muted mb-4">
                    Upload your first doctor visit recording to get started.
                  </p>
                  <Button onClick={() => setActiveTab('upload')}>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Recording
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {summaries.map((summary) => (
                  <SummaryCard
                    key={summary.summaryId}
                    summary={summary}
                    variant="withActions"
                    onViewDetails={handleViewSummaryDetails}
                    onPlayAudio={handlePlayAudio}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Actions Tab */}
          <TabsContent value="actions" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sh-heading text-sh-text">Your Health Action Plan</h2>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Action
              </Button>
            </div>

            {allActions.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <CheckSquare className="w-12 h-12 text-sh-muted mx-auto mb-4" />
                  <h3 className="text-sh-heading text-sh-text mb-2">No action items yet</h3>
                  <p className="text-sh-muted mb-4">
                    Action items will appear here after you upload and process doctor visit recordings.
                  </p>
                  <Button onClick={() => setActiveTab('upload')}>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Recording
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Pending Actions */}
                {pendingActions.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-sh-text mb-3">
                      Pending Actions ({pendingActions.length})
                    </h3>
                    <div className="space-y-3">
                      {pendingActions.map((action) => (
                        <ActionItem
                          key={action.actionId}
                          action={action}
                          variant="checkbox"
                          onStatusChange={handleActionStatusChange}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Completed Actions */}
                {completedActions.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-sh-text mb-3">
                      Completed Actions ({completedActions.length})
                    </h3>
                    <div className="space-y-3">
                      {completedActions.map((action) => (
                        <ActionItem
                          key={action.actionId}
                          action={action}
                          variant="checkbox"
                          onStatusChange={handleActionStatusChange}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Archive Tab */}
          <TabsContent value="archive" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sh-heading text-sh-text">Health Archive</h2>
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Search Archive
              </Button>
            </div>

            <div className="space-y-4">
              {summaries.map((summary) => (
                <SummaryCard
                  key={summary.summaryId}
                  summary={summary}
                  variant="compact"
                  onViewDetails={handleViewSummaryDetails}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  )
}
