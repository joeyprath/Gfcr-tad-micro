import { NextRequest, NextResponse } from "next/server";

const voteStore = new Map<string, { diyYes: number; accountOnly: number }>();

export async function GET(request: NextRequest) {
  const yardId = new URL(request.url).searchParams.get("yardId") || "";
  const current = voteStore.get(yardId) ?? { diyYes: 0, accountOnly: 0 };
  return NextResponse.json({ yardId, ...current });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      yardId?: string;
      vote?: "diy_yes" | "account_only";
    };
    if (!body.yardId || !body.vote) {
      return NextResponse.json({ error: "Missing yardId or vote" }, { status: 400 });
    }
    const current = voteStore.get(body.yardId) ?? { diyYes: 0, accountOnly: 0 };
    if (body.vote === "diy_yes") current.diyYes += 1;
    else current.accountOnly += 1;
    voteStore.set(body.yardId, current);
    return NextResponse.json({ ok: true, yardId: body.yardId, ...current });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
