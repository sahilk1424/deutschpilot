import { NextResponse } from "next/server";
import { z } from "zod";
import { generateTutorReply } from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";

const chatSchema = z.object({
  message: z.string().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })
    )
    .optional(),
  language: z.string().optional(),
  context: z.string().optional(),
  level: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid chat request payload." },
        { status: 400 }
      );
    }

    const result = await generateTutorReply(parsed.data);

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase.from("ai_chat_messages").insert([
        {
          user_id: user.id,
          session_type: "drawer",
          role: "user",
          content: parsed.data.message,
          metadata: { context: parsed.data.context ?? "" },
        },
        {
          user_id: user.id,
          session_type: "drawer",
          role: "assistant",
          content: result.reply,
          metadata: { mode: result.mode },
        },
      ]);
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Unable to process tutor response right now." },
      { status: 500 }
    );
  }
}
