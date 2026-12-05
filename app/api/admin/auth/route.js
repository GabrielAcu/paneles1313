import { NextResponse } from "next/server";
import { ADMIN_COOKIE, getAdminPin } from "@/lib/admin-auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const pin = String(body.pin || "").trim();

    if (!/^\d{6}$/.test(pin)) {
      return NextResponse.json(
        { error: "Ingresá un PIN numérico de 6 dígitos." },
        { status: 400 }
      );
    }

    if (pin !== getAdminPin()) {
      return NextResponse.json({ error: "PIN incorrecto." }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, pin, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Error al validar el PIN." }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
