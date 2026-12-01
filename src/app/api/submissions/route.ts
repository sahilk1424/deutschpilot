import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const submissionSchema = z.object({
  kind: z.enum(["contact", "feedback", "issue_report", "online_class"]),
  payload: z.record(z.string(), z.unknown()),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = submissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid submission payload." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase.from("submissions").insert({
      user_id: user?.id ?? null,
      kind: parsed.data.kind,
      payload: parsed.data.payload,
    });

    if (error) {
      console.error("Submission DB error:", error);
      return NextResponse.json(
        { error: "Failed to store submission." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Submission API error:", error);
    return NextResponse.json(
      { error: "Unexpected error saving submission." },
      { status: 500 }
    );
  }
}
