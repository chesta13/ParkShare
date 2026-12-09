import { NextRequest, NextResponse } from "next/server";
import { rejectUntrustedMutation } from "@/lib/request-origin";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const rejected = rejectUntrustedMutation(request);
  if (rejected) return rejected;
  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
