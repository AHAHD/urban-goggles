import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const MODE_INSTRUCTIONS: Record<string, string> = {
  post: `Write a social media post/carousel. Use their exact tone, vocabulary, and style.
Include relevant emojis naturally. Add 2–3 hashtags at the end. Make it feel personal and authentic.`,

  reply: `Write a reply to a fan comment. Match their casual/formal tone.
Keep it warm, engaging, on-brand. Max 3 sentences. Sound human, not corporate.`,

  email: `Write a professional brand collaboration email. Keep it genuine and enthusiastic.
Include: greeting, who they are, why this collab makes sense, proposed deliverables, next steps.
Sign off in their style. 3–4 short paragraphs max.`,

  tweet: `Write a tweet or thread in their voice. Punchy, opinionated, shareable.
For threads: use 1/ 2/ 3/ format. Include a hook that stops the scroll.
Sound like a real person, not a brand account.`,

  bio: `Write a platform bio. Punchy, scroll-stopping, personality-forward.
Include what they do, who they help, and one unique hook. Max 150 chars for IG, longer for LinkedIn.
No generic phrases like "passionate about" or "dedicated to".`,

  caption: `Write a video caption with: a strong hook (first line), body (value/story), CTA.
Use line breaks for readability. Include 5–8 hashtags at the end.
Match their energy — hype, calm, educational, or personal depending on context.`,
};

export async function POST(request: NextRequest) {
  try {
    const { mode, context, profile } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const brandContext = profile ? `
CREATOR PROFILE (write EXACTLY like this person):
- Name: ${profile.name}
- Niche: ${profile.niche}
- Brand Tone: ${profile.tone}
- Platforms: ${profile.platforms?.join(', ')}
- Content Pillars: ${profile.pillars?.join(', ')}
- Vocabulary they use: ${profile.brandVoice?.vocabularyToUse?.join(', ') || 'natural, authentic'}
- Vocabulary to AVOID: ${profile.brandVoice?.vocabularyToAvoid?.join(', ') || 'corporate jargon'}
- Unique angle: ${profile.brandVoice?.uniqueAngle || 'authentic storytelling'}
- Example hook formulas: ${profile.brandVoice?.hookFormulas?.slice(0, 2).join(' | ') || 'question-based hooks'}
` : 'Write in a casual, authentic creator voice.';

    const modeInstruction = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.post;

    const prompt = `${brandContext}

TASK: ${modeInstruction}

CONTEXT / BRIEF:
${context}

CRITICAL RULES:
- Write ONLY the final output — no intro, no explanation, no "Here's your post:"
- Sound exactly like ${profile?.name || 'the creator'} wrote this themselves
- Never sound like AI — be human, imperfect, real
- Match the energy of the brief exactly`;

    const result = await model.generateContent(prompt);
    const output = result.response.text().trim();

    return NextResponse.json({ success: true, output });
  } catch (error) {
    console.error('Digital twin error:', error);
    return NextResponse.json({ success: false, error: 'Generation failed' }, { status: 500 });
  }
}
