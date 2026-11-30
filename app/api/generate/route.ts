
import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `Create an original funny brainrot episode.
          Return JSON with:
          title, caption, hashtags, script.
          Make the script around 30 seconds.
          Keep it absurd and entertaining.`
        },
        {
          role: "user",
          content: "Create a completely random new brainrot episode."
        }
      ]
    });

    const data = JSON.parse(
      completion.choices[0].message.content || "{}"
    );

    const speech = await openai.audio.speech.create({
      model: "tts-1",
      voice: "alloy",
      input: data.script
    });

    const audio = Buffer.from(
      await speech.arrayBuffer()
    ).toString("base64");

    return NextResponse.json({
      ...data,
      audioUrl: `data:audio/mpeg;base64,${audio}`
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Generation failed. Check your API key." },
      { status: 500 }
    );
  }
}
