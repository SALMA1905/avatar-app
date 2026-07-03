import { NextResponse } from "next/server";

export async function POST() {
  try {
    const response = await fetch(
      "https://api.liveavatar.com/v1/sessions/token",
      {
        method: "POST",
        headers: {
          "X-API-KEY": process.env.LIVEAVATAR_API_KEY!,
          "Content-Type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          mode: "FULL",
          avatar_id: process.env.AVATAR_ID,
          avatar_persona: {
            voice_id: process.env.VOICE_ID,
            context_id: process.env.CONTEXT_ID,
            language: "en",
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "LiveAvatar API error",
          details: data,
        },
        { status: response.status }
      );
    }

    const token = data.session_token || data.data?.session_token;

    return NextResponse.json({
      session_token: token,
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Unable to create session" },
      { status: 500 }
    );
  }
}