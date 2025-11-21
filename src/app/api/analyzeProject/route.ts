import { NextRequest, NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

export async function POST(req: NextRequest) {
  try {
    const { projectFiles, task } = await req.json();

    if (!projectFiles || !task) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    const chat = new ChatOpenAI({
      model: "gpt-4o-mini", // new field name (not modelName)
      apiKey: process.env.OPENAI_API_KEY!,
    });

    const prompt = [
      new SystemMessage(
        `You are a code AI assistant. Analyze these project files for the following task: ${task}`
      ),
      new HumanMessage(
        `Files:\n${projectFiles
          .map((f: any) => `${f.name}: ${f.content.substring(0, 500)}...`)
          .join("\n\n")}`
      ),
    ];

    const response = await chat.invoke(prompt);

    return NextResponse.json({ result: response.content });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
