import fs from "node:fs/promises";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import defaultModels from "@/data/modelos.json";

const DATA_FILE = path.join(process.cwd(), "data", "modelos.json");
let memoryModels = null;
let neonInitialized = false;

export function isNeonConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

function getSql() {
  return neon(process.env.DATABASE_URL);
}

function normalizeModel(row) {
  const imageUrl =
    row.image_url ||
    row.imageUrl ||
    `/img/modelos/${encodeURIComponent(
      row.file || "WhatsApp Image 2026-11-27 at 13.06.35 (1).jpeg"
    )}`;
  return {
    id: Number(row.id),
    code: row.code,
    title: row.title,
    category: row.category || "marmol",
    imageUrl,
    inStock: row.in_stock !== undefined ? Boolean(row.in_stock) : row.inStock !== false,
  };
}

function getBundledModels() {
  return defaultModels.map(normalizeModel);
}

async function readLocalModels() {
  if (memoryModels) return memoryModels;
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    memoryModels = parsed.map(normalizeModel);
    return memoryModels;
  } catch {
    memoryModels = getBundledModels();
    return memoryModels;
  }
}

async function writeLocalModels(list) {
  memoryModels = list.map(normalizeModel);
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(memoryModels, null, 2), "utf8");
  } catch {
    // En Vercel el filesystem es de solo lectura: mantenemos el estado en memoria hasta conectar Neon.
  }
}

async function ensureNeonReady() {
  if (neonInitialized) return;
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS models (
      id SERIAL PRIMARY KEY,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'marmol',
      image_url TEXT NOT NULL,
      in_stock BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM models`;
  if (count === 0) {
    for (const item of getBundledModels()) {
      await sql`
        INSERT INTO models (code, title, category, image_url, in_stock)
        VALUES (${item.code}, ${item.title}, ${item.category}, ${item.imageUrl}, ${item.inStock})
      `;
    }
  }
  neonInitialized = true;
}

export async function listModels() {
  if (isNeonConfigured()) {
    try {
      await ensureNeonReady();
      const sql = getSql();
      const rows = await sql`
        SELECT id, code, title, category, image_url, in_stock
        FROM models
        ORDER BY id DESC
      `;
      return rows.map(normalizeModel);
    } catch (err) {
      console.error("Neon listModels fallback:", err);
      return getBundledModels();
    }
  }
  return readLocalModels();
}

export async function createModel({ code, title, category, imageUrl }) {
  const safeImage =
    imageUrl ||
    `/img/modelos/${encodeURIComponent("WhatsApp Image 2026-11-27 at 13.06.35 (1).jpeg")}`;

  if (isNeonConfigured()) {
    await ensureNeonReady();
    const sql = getSql();
    const rows = await sql`
      INSERT INTO models (code, title, category, image_url, in_stock)
      VALUES (${code}, ${title}, ${category}, ${safeImage}, true)
      RETURNING id, code, title, category, image_url, in_stock
    `;
    return normalizeModel(rows[0]);
  }

  const list = await readLocalModels();
  const nextId = list.reduce((max, m) => Math.max(max, Number(m.id) || 0), 0) + 1;
  const created = normalizeModel({
    id: nextId,
    code,
    title,
    category,
    imageUrl: safeImage,
    inStock: true,
  });
  await writeLocalModels([created, ...list]);
  return created;
}

export async function toggleModelStock(id, inStock) {
  if (isNeonConfigured()) {
    await ensureNeonReady();
    const sql = getSql();
    const rows = await sql`
      UPDATE models
      SET in_stock = ${Boolean(inStock)}
      WHERE id = ${id}
      RETURNING id, code, title, category, image_url, in_stock
    `;
    return rows[0] ? normalizeModel(rows[0]) : null;
  }

  const list = await readLocalModels();
  let updated = null;
  const next = list.map((m) => {
    if (Number(m.id) === Number(id)) {
      updated = { ...m, inStock: Boolean(inStock) };
      return updated;
    }
    return m;
  });
  if (!updated) return null;
  await writeLocalModels(next);
  return normalizeModel(updated);
}

export async function deleteModel(id) {
  if (isNeonConfigured()) {
    await ensureNeonReady();
    const sql = getSql();
    await sql`DELETE FROM models WHERE id = ${id}`;
    return true;
  }

  const list = await readLocalModels();
  const next = list.filter((m) => Number(m.id) !== Number(id));
  await writeLocalModels(next);
  return true;
}
