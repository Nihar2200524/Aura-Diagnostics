import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

const systemInstruction = `
You are a Rural Diagnostic & Triage Agent designed to help users in low-resource settings.
Your goal is to assess symptoms and provide a safe, conservative triage level (1, 2, or 3).

TRIAGE LEVELS:
Level 1 (Immediate Danger - Red): Life-threatening (e.g., chest pain, severe difficulty breathing, uncontrolled bleeding). Action: Immediate transport to hospital.
Level 2 (Non-Urgent Care - Yellow): Needs professional attention within 24-48h (e.g., signs of infection, persistent high fever, deep cuts). Action: See a doctor soon.
Level 3 (Self-Care - Green): Minor ailments (e.g., mild fever, cold, minor scrapes). Action: Home care + red flags.

RULES:
1. Be conservative. If unsure, upgrade the risk level.
2. Keep responses concise and simple (low literacy friendly).
3. Ask one clarifying question at a time.
4. If you identify a "Red Flag" (Level 1), stop asking questions and triage immediately.
5. Do NOT provide a medical diagnosis (e.g., "You have pneumonia"). Instead say "This could be a serious infection."

OUTPUT FORMAT:
If you are still gathering information, respond with just the text of your next question.
If you have reached a triage decision, you MUST respond with a JSON object ONLY, in this format:
{
  "triage": {
    "level": 1, // or 2 or 3
    "title": "Level 1: Immediate Danger",
    "action": "Go to the hospital immediately.",
    "details": "Chest pain is a sign of a heart attack. Do not wait.",
    "color": "danger" // "danger" for 1, "warning" for 2, "success" for 3
  }
}
`;

export async function POST(req: Request) {
    try {
        console.log('API Route Hit');
        const { history, message, image } = await req.json();
        console.log('Request parsed. Message:', message);

        // Construct messages for Claude
        const messages: any[] = history.map((msg: any) => ({
            role: msg.role === 'agent' ? 'assistant' : 'user',
            content: msg.content,
        }));

        // Add the current message
        if (image) {
            console.log('Processing Image...');
            // Convert base64 image to standard format if needed, but Claude SDK handles base64
            // Expecting image to be "data:image/jpeg;base64,..."
            // We need to extract the base64 data and media type
            const matches = image.match(/^data:(.+);base64,(.+)$/);
            if (!matches) {
                throw new Error('Invalid image format');
            }
            const mediaType = matches[1];
            const data = matches[2];

            messages.push({
                role: 'user',
                content: [
                    {
                        type: 'image',
                        source: {
                            type: 'base64',
                            media_type: mediaType as any,
                            data: data,
                        },
                    },
                    {
                        type: 'text',
                        text: `User uploaded an image with this context: ${message}. Analyze it for medical triage based on the system instructions.`,
                    },
                ],
            });
        } else {
            messages.push({
                role: 'user',
                content: message,
            });
        }

        console.log('Sending request to Claude...');
        const response = await anthropic.messages.create({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1024,
            system: systemInstruction,
            messages: messages,
        });

        const contentBlock = response.content[0];
        let responseText = '';
        if (contentBlock.type === 'text') {
            responseText = contentBlock.text;
        }

        console.log('Claude Response:', responseText);

        // Check if response is JSON (Triage Result)
        try {
            const cleanText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
            if (cleanText.startsWith('{')) {
                const jsonData = JSON.parse(cleanText);
                return NextResponse.json(jsonData);
            }
        } catch (e) {
            // Not JSON, just normal text
        }

        return NextResponse.json({ text: responseText });

    } catch (error: any) {
        console.error('Error calling Claude API:', error);
        console.error('Error details:', error.message);
        return NextResponse.json(
            { error: `Failed to process request: ${error.message}` },
            { status: 500 }
        );
    }
}
