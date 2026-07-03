import { NextResponse } from "next/server";
import { knowledgeBase } from "../../../data/knowledge";

export async function POST(req: Request) {
  const { question } = await req.json();

  const q = question.toLowerCase();

  const match = knowledgeBase.find((item) =>
    item.keywords.some((keyword) =>
      q.includes(keyword.toLowerCase())
    )
  );

  const answer = match
    ? match.answer
    : "Sorry, I can only answer questions related to the provided knowledge base.";

  return NextResponse.json({ answer });
}