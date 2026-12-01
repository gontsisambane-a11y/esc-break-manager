import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { username, password } = await req.json();
  const ok =
    username?.trim().toLowerCase() === process.env.MANAGER_USERNAME?.toLowerCase() &&
    password === process.env.MANAGER_PASSWORD;

  if (!ok) return NextResponse.json({ error: "Incorrect credentials" }, { status: 401 });

  const res = NextResponse.json({ ok: true });
  res.cookies.set("manager_session", process.env.MANAGER_SESSION_TOKEN!, {
    httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12,
  });
  return res;
}
