import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deleteModel, toggleModelStock } from "@/lib/models-store";

export const dynamic = "force-dynamic";

export async function PATCH(request, context) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await request.json();
    const updated = await toggleModelStock(Number(id), Boolean(body.inStock));
    if (!updated) {
      return NextResponse.json({ error: "Modelo no encontrado" }, { status: 404 });
    }
    return NextResponse.json({ model: updated });
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudo actualizar el stock", detail: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, context) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    await deleteModel(Number(id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudo eliminar el modelo", detail: error.message },
      { status: 500 }
    );
  }
}
