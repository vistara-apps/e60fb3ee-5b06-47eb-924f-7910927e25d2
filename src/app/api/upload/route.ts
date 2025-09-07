import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import { join } from 'path'

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData()
    const file: File | null = data.get('audio') as unknown as File
    const userId = data.get('userId') as string

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/aac']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ 
        error: 'Invalid file type. Please upload MP3, WAV, M4A, or AAC files.' 
      }, { status: 400 })
    }

    // Validate file size (50MB limit)
    const maxSize = 50 * 1024 * 1024 // 50MB in bytes
    if (file.size > maxSize) {
      return NextResponse.json({ 
        error: 'File too large. Maximum size is 50MB.' 
      }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Generate unique filename
    const timestamp = Date.now()
    const filename = `${userId}_${timestamp}_${file.name}`
    const uploadDir = join(process.cwd(), 'uploads')
    const filepath = join(uploadDir, filename)

    // Create uploads directory if it doesn't exist
    try {
      await writeFile(filepath, buffer)
    } catch (error) {
      console.error('File write error:', error)
      return NextResponse.json({ error: 'Failed to save file' }, { status: 500 })
    }

    // Generate record ID
    const recordId = `record_${timestamp}_${Math.random().toString(36).substr(2, 9)}`

    // In a real implementation, you would:
    // 1. Store file metadata in database
    // 2. Upload file to cloud storage (S3, IPFS, etc.)
    // 3. Queue transcription job
    // 4. Queue AI summary generation

    // Simulate processing delay
    setTimeout(async () => {
      try {
        // Here you would call your transcription service (AssemblyAI, Deepgram, etc.)
        // const transcription = await transcribeAudio(filepath)
        
        // Then call your AI service (OpenAI, Anthropic, etc.) to generate summary
        // const summary = await generateSummary(transcription)
        
        // Store results in database
        console.log(`Processing completed for record: ${recordId}`)
      } catch (error) {
        console.error('Processing error:', error)
      }
    }, 1000)

    return NextResponse.json({
      success: true,
      recordId,
      filename,
      size: file.size,
      type: file.type,
      message: 'File uploaded successfully. Processing will begin shortly.'
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Audio upload endpoint. Use POST to upload files.' 
  })
}
