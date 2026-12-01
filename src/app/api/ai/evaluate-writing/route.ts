import { NextResponse } from "next/server";
import { z } from "zod";
import { evaluateWritingResponse } from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";

const writingSchema = z.object({
  text: z.string().min(5).max(5000),
  prompt: z.string().min(1).max(2000),
  level: z.string().default("b1"),
  provider: z.string().default("goethe"),
  targetWords: z.number().int().positive().optional(),
  teil: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = writingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please write at least a short German sentence before evaluating." },
        { status: 400 }
      );
    }

    const evaluation = await evaluateWritingResponse(parsed.data);

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase.from("practice_attempts").insert({
        user_id: user.id,
        provider: parsed.data.provider,
        level: parsed.data.level,
        skill: "schreiben",
        teil: parsed.data.teil ?? "teil1",
        question_id: `${parsed.data.provider}-${parsed.data.level}-schreiben`,
        selected_answer: parsed.data.text.slice(0, 1500),
        is_correct: evaluation.overallScore >= 15,
        score: Math.round((evaluation.overallScore / evaluation.maxScore) * 100),
        feedback: evaluation,
      });
    }

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error("Writing eval error:", error);
    return NextResponse.json(
      { error: "Writing evaluation failed." },
      { status: 500 }
    );
  }
}
