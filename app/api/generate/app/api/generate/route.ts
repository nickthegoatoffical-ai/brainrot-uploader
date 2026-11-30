
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const ideas = [
  {
    title: 'Bombardiro Crocodilo',
    prompt: 'A bizarre flying crocodile fused with a military bomber aircraft, flying over an Italian village, absurd surreal Italian brainrot humor, cinematic 3D animation, dramatic camera movement'
  },
  {
    title: 'Tralalero Tralala',
    prompt: 'A bizarre blue shark wearing bright blue sneakers running through an Italian city street, surreal funny Italian brainrot animation, cinematic 3D cartoon style'
  },
  {
    title: 'Ballerina Cappuccina',
    prompt: 'A living cappuccino cup wearing a pink ballerina dress performing an absurd ballet dance in a grand Italian theater, surreal 3D animated comedy'
  },
  {
    title: 'Tung Tung Tung Sahur',
    prompt: 'A strange wooden creature carrying a baseball bat running through a surreal nighttime village, funny chaotic Italian brainrot style, cinematic 3D animation'
  }
];

export async function POST() {
  try {
    const apiKey = process.env.AGNES_API_KEY;

    if (!apiKey) {
      throw new Error('Missing AGNES_API_KEY environment variable');
    }

    const idea = ideas[Math.floor(Math.random() * ideas.length)];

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
          prompt: idea.prompt,
          mode: 'text',
          seconds: '5',
          size: '720P',
          aspect_ratio: '9:16',
          n: 1
        }),
        cache: 'no-store'
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error?.message ||
        data.message ||
        'Agnes video generation failed'
      );
    }

    const videoId = data.video_id || data.id || data.task_id;

    if (!videoId) {
      throw new Error('Agnes did not return a video ID');
    }

    return NextResponse.json({
      success: true,
      title: idea.title,
      caption: `Nobody is ready for ${idea.title} 😭`,
      hashtags: [
        '#italianbrainrot',
        '#brainrot',
        '#fyp',
        '#ai'
      ],
      script: idea.prompt,
      videoId,
      status: 'processing'
    });

  } catch (error: any) {
    console.error('Generation error:', error);

    return NextResponse.json(
      { error: error.message || 'Generation failed' },
      { status: 500 }
    );
  }
}
