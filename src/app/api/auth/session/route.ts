import { type NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { auth } from "@/lib/firebase-admin";
import { getUser } from "@/services/userService";

export async function GET(request: NextRequest) {
  const session = cookies().get("session")?.value || "";

  if (!session) {
    return NextResponse.json({ isLogged: false }, { status: 401 });
  }

  try {
    const decodedClaims = await auth.verifySessionCookie(session, true);
    const user = await getUser(decodedClaims.uid);
    if (!user) {
        return NextResponse.json({ isLogged: false }, { status: 401 });
    }
    return NextResponse.json({ isLogged: true, uid: user.uid, role: user.role }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ isLogged: false }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  const { idToken } = await request.json();

  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days

  try {
    const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
    cookies().set("session", sessionCookie, { maxAge: expiresIn, httpOnly: true, secure: process.env.NODE_ENV === 'production' });
    
    // Also need to get user role
    const decodedClaims = await auth.verifyIdToken(idToken);
    const user = await getUser(decodedClaims.uid);

    return NextResponse.json({ status: "success", role: user?.role || 'user' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: "error" }, { status: 401 });
  }
}

export async function DELETE(request: NextRequest) {
    cookies().delete("session");
    return NextResponse.json({ status: "success" });
}
