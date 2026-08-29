import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request) {
  try {
    const body = await request.json();
    const { passcode } = body;

    if (passcode === process.env.ADMIN_PASS) {
        
      const cookieStore = await cookies();
      
      cookieStore.set("court_admin_session", "true", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // Only require HTTPS in production
        maxAge: 60 * 60 * 24 * 7, // 1 week in seconds
        path: "/",
      });
      
      return NextResponse.json({ success: true }, { status: 200 });
    }

    return NextResponse.json({ error: "Incorrect passcode." }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}