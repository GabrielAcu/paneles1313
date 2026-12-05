import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createModel, isNeonConfigured, listModels } from "@/lib/models-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const models = await listModels();
    return NextResponse.json({
      source: isNeonConfigured() ? "neon" : "json",
      models,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudieron cargar los modelos", detail: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const code = String(body.code || "").trim();
    const title = String(body.title || "").trim();
    const category = String(body.category || "marmol").trim();
    const imageUrl = String(body.imageUrl || "").trim();

    if (!code || !title) {
      return NextResponse.json(
        { error: "Código y nombre son obligatorios" },
        { status: 400 }
      );
    }

    const model = await createModel({ code, title, category, imageUrl });
    return NextResponse.json({ model }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudo guardar el modelo", detail: error.message },
      { status: 500 }
    );
  }
}
