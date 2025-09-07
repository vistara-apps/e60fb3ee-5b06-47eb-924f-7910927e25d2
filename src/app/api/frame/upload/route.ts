import { NextRequest, NextResponse } from 'next/server'
import { getFrameMessage, getFrameHtmlResponse } from '@coinbase/onchainkit/frame'

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await req.json()
    const { isValid, message } = await getFrameMessage(body, {
      neynarApiKey: process.env.NEYNAR_API_KEY || 'NEYNAR_API_DOCS',
    })

    if (!isValid) {
      return new NextResponse('Message not valid', { status: 500 })
    }

    // Get user's Farcaster ID
    const userFid = message.interactor.fid

    // Create frame response for audio upload
    return new NextResponse(
      getFrameHtmlResponse({
        buttons: [
          {
            label: 'Open SoundScribe Health',
            action: 'link',
            target: `${process.env.NEXT_PUBLIC_BASE_URL}?fid=${userFid}`,
          },
          {
            label: 'View My Summaries',
            action: 'post',
            target: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/summaries`,
          },
        ],
        image: {
          src: `${process.env.NEXT_PUBLIC_BASE_URL}/frame-upload.png`,
          aspectRatio: '1.91:1',
        },
        postUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/upload`,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'text/html',
        },
      }
    )
  } catch (error) {
    console.error('Frame upload error:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

export async function GET(): Promise<Response> {
  return new NextResponse(
    getFrameHtmlResponse({
      buttons: [
        {
          label: 'Upload Audio Recording',
          action: 'post',
        },
        {
          label: 'View Summaries',
          action: 'post',
          target: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/summaries`,
        },
        {
          label: 'Action Plan',
          action: 'post',
          target: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/actions`,
        },
      ],
      image: {
        src: `${process.env.NEXT_PUBLIC_BASE_URL}/frame-welcome.png`,
        aspectRatio: '1.91:1',
      },
      postUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/upload`,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
      },
    }
  )
}
