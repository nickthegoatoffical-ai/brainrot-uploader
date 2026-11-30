import OpenAI from "openai";
import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST() {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({error:"OPENAI_API_KEY is missing in Vercel environment variables."},{status:500});
    const openai = new OpenAI({apiKey:process.env.OPENAI_API_KEY});
    const completion = await openai.chat.completions.create({
      model:"gpt-4o-mini",
      response_format:{type:"json_object"},
      messages:[
        {role:"system",content:"Create one original, absurd, family-friendly short-form brainrot episode. Return JSON with title (under 80 chars), caption, hashtags (array of 4-6 strings beginning #), and script (about 25-35 seconds spoken). Avoid copyrighted characters, impersonation, dangerous challenges, and claims that the content is real."},
        {role:"user",content:"Invent a completely new random brainrot episode. Do not reuse a known meme verbatim."}
      ]
    });
    const data=JSON.parse(completion.choices[0]?.message?.content || "{}");
    const speech=await openai.audio.speech.create({model:"tts-1",voice:"alloy",input:data.script || "A new brainrot episode is loading."});
    const audio=Buffer.from(await speech.arrayBuffer()).toString("base64");
    return NextResponse.json({...data,audioUrl:`data:audio/mpeg;base64,${audio}`});
  } catch(e:any) {
    console.error(e);
    return NextResponse.json({error:"Could not generate content. Check server logs and API billing."},{status:500});
  }
}
