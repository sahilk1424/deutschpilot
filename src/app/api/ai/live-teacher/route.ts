import { NextResponse } from "next/server";
import { z } from "zod";
import { generateLiveTeacherTurn } from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";

const liveTeacherSchema = z.object({
  userMessage: z.string().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })
    )
    .default([]),
  level: z.string().default("B1"),
  exam: z.string().default("Goethe"),
  focus: z.string().default("Speaking exam simulation"),
  part: z.string().default("Teil 1"),
  starterPrompt: z.string().default(""),
  topicId: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = liveTeacherSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid speaking turn payload." },
        { status: 400 }
      );
    }

    const result = await generateLiveTeacherTurn(parsed.data);

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase.from("ai_chat_messages").insert([
        {
          user_id: user.id,
          session_type: "live_teacher",
          topic_id: parsed.data.topicId ?? null,
          role: "user",
          content: parsed.data.userMessage,
          metadata: {
            level: parsed.data.level,
            exam: parsed.data.exam,
          },
        },
        {
          user_id: user.id,
          session_type: "live_teacher",
          topic_id: parsed.data.topicId ?? null,
          role: "assistant",
          content: result.teacherReply,
          metadata: {
            gentleCorrection: result.gentleCorrection,
            suggestedPhrase: result.suggestedPhrase,
          },
        },
      ]);
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Live teacher API error:", error);
    return NextResponse.json(
      { error: "Live teacher turn failed." },
      { status: 500 }
    );
  }
}
