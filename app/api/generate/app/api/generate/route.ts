
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST() {
  const apiKey = process.env.AGNES_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json({
      error: 'AGNES_API_KEY is missing from Vercel'
    }, { status: 500 });
  }

  try {
    const response = await fetch(
      'https://apihub.agnes-ai.com/v1/videos',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'agnes-video-2.5-flash',
          prompt: 'A funny surreal Italian brainrot character, a crocodile flying through an Italian city, colorful cinematic 3D animation',
          mode: 'text',
          seconds: '5',
          size: '720P',
          aspect_ratio: '9:16',
          n: 1
        }),
        cache: 'no-store'
      }
    );

    const raw = await response.text();

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      data = { raw };
    }

    if (!response.ok) {
      console.error('Agnes API error:', response.status, data);

      return NextResponse.json({
        error: 'Agnes API rejected the request',
        status: response.status,
        details: data
      }, { status: 502 });
    }

    const videoId =
      data.video_id || data.id || data.task_id;

    if (!videoId) {
      return NextResponse.json({
        error: 'No video ID returned',
        details: data
      }, { status: 502 });
    }

    return NextResponse.json({
      success: true,
      videoId,
      status: 'processing',
      details: data
    });

  } catch (error: any) {
    console.error(error);

    return NextResponse.json({
      error: error.message || 'Server error'
    }, { status: 500 });
  }
}
