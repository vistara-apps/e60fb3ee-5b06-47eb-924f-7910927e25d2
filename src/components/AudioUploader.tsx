'use client'

import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileAudio, X, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { cn, formatFileSize, isValidAudioFile, isFileSizeValid } from '@/lib/utils'
import type { AudioUploaderProps, FileUploadProgress } from '@/types'

export function AudioUploader({
  variant = 'dragDrop',
  onUpload,
  isUploading = false,
  maxFileSize = 50, // 50MB default
  acceptedFormats = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/aac']
}: AudioUploaderProps) {
  const [uploadProgress, setUploadProgress] = useState<FileUploadProgress | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setError(null)
    
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0]
      if (rejection.errors.some((e: any) => e.code === 'file-too-large')) {
        setError(`File size must be less than ${maxFileSize}MB`)
      } else if (rejection.errors.some((e: any) => e.code === 'file-invalid-type')) {
        setError('Please upload a valid audio file (MP3, WAV, M4A, AAC)')
      } else {
        setError('Invalid file. Please try again.')
      }
      return
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      
      // Additional validation
      if (!isValidAudioFile(file)) {
        setError('Please upload a valid audio file')
        return
      }
      
      if (!isFileSizeValid(file, maxFileSize)) {
        setError(`File size must be less than ${maxFileSize}MB`)
        return
      }

      // Simulate upload progress
      setUploadProgress({
        fileName: file.name,
        progress: 0,
        status: 'uploading'
      })

      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (!prev) return null
          const newProgress = Math.min(prev.progress + Math.random() * 30, 95)
          return { ...prev, progress: newProgress }
        })
      }, 500)

      // Call the upload handler
      onUpload(file)

      // Complete the progress after a delay
      setTimeout(() => {
        clearInterval(progressInterval)
        setUploadProgress(prev => prev ? { ...prev, progress: 100, status: 'completed' } : null)
        setTimeout(() => setUploadProgress(null), 2000)
      }, 2000)
    }
  }, [onUpload, maxFileSize])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': acceptedFormats
    },
    maxSize: maxFileSize * 1024 * 1024,
    multiple: false,
    disabled: isUploading
  })

  const clearError = () => setError(null)

  if (variant === 'button') {
    return (
      <div className="space-y-4">
        <Button
          {...getRootProps()}
          variant="outline"
          size="lg"
          disabled={isUploading}
          className="w-full h-12"
        >
          <input {...getInputProps()} />
          <Upload className="w-4 h-4 mr-2" />
          {isUploading ? 'Processing...' : 'Upload Audio Recording'}
        </Button>
        
        {uploadProgress && (
          <UploadProgressCard progress={uploadProgress} />
        )}
        
        {error && (
          <ErrorCard error={error} onClear={clearError} />
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Card
        {...getRootProps()}
        className={cn(
          "cursor-pointer transition-all duration-200 hover:shadow-sh-modal",
          isDragActive && "border-sh-primary bg-sh-primary/5",
          isUploading && "opacity-50 cursor-not-allowed",
          error && "border-red-300"
        )}
      >
        <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
          <input {...getInputProps()} />
          
          <div className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors",
            isDragActive ? "bg-sh-primary text-white" : "bg-sh-bg text-sh-muted"
          )}>
            <FileAudio className="w-8 h-8" />
          </div>
          
          <h3 className="text-sh-heading font-semibold mb-2">
            {isDragActive ? 'Drop your audio file here' : 'Upload Doctor Visit Recording'}
          </h3>
          
          <p className="text-sh-muted text-sm mb-4 max-w-sm">
            Drag and drop your audio recording here, or click to browse. 
            Supports MP3, WAV, M4A, and AAC files up to {maxFileSize}MB.
          </p>
          
          <Button variant="outline" size="sm" disabled={isUploading}>
            <Upload className="w-4 h-4 mr-2" />
            Choose File
          </Button>
        </CardContent>
      </Card>
      
      {uploadProgress && (
        <UploadProgressCard progress={uploadProgress} />
      )}
      
      {error && (
        <ErrorCard error={error} onClear={clearError} />
      )}
    </div>
  )
}

function UploadProgressCard({ progress }: { progress: FileUploadProgress }) {
  return (
    <Card className="animate-sh-fade-in">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <FileAudio className="w-4 h-4 text-sh-primary" />
            <span className="text-sm font-medium truncate">{progress.fileName}</span>
          </div>
          <span className="text-xs text-sh-muted">
            {progress.status === 'completed' ? 'Complete' : `${Math.round(progress.progress)}%`}
          </span>
        </div>
        <Progress value={progress.progress} className="h-2" />
        {progress.status === 'uploading' && (
          <p className="text-xs text-sh-muted mt-2">
            Uploading and processing your audio...
          </p>
        )}
        {progress.status === 'completed' && (
          <p className="text-xs text-green-600 mt-2">
            ✓ Upload complete! Processing summary...
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function ErrorCard({ error, onClear }: { error: string; onClear: () => void }) {
  return (
    <Card className="border-red-200 bg-red-50 animate-sh-fade-in">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">Upload Error</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-red-600 hover:text-red-800 h-auto p-1"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
