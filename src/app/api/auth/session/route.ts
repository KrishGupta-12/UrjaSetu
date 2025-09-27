import { NextResponse, type NextRequest } from "next/server";

// This API route is temporarily disabled for mock authentication.

export async function GET(request: NextRequest) {
  return NextResponse.json({ isLogged: false, message: "Mock mode enabled" }, { status: 401 });
}

export async function POST(request: NextRequest) {
    return NextResponse.json({ status: "success", message: "Mock mode enabled" });
}

export async function DELETE(request: NextRequest) {
    return NextResponse.json({ status: "success", message: "Mock mode enabled" });
}
