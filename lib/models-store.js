import fs from "node:fs/promises";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const DATA_FILE = path.join(process.cwd(), "data", "modelos.json");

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
    `/img/modelos/${encodeURIComponent(row.file || "WhatsApp Image 2026-11-27 at 13.06.35 (1).jpeg")}`;
  return {
    id: Number(row.id),
    code: row.code,
    title: row.title,
    category: row.category || "marmol",
    imageUrl,
    inStock: row.in_stock !== undefined ? Boolean(row.in_stock) : row.inStock !== false,
  };
}

async function readJsonModels() {
  const raw = await fs.readFile(DATA_FILE, "utf8");
  return JSON.parse(raw);
}

async function writeJsonModels(list) {
  await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), "utf8");
}

export async function listModels() {
  if (isNeonConfigured()) {
    const sql = getSql();
    const rows = await sql`
      SELECT id, code, title, category, image_url, in_stock
      FROM models
      ORDER BY id DESC
    `;
    return rows.map(normalizeModel);
  }
  const items = await readJsonModels();
  return items.map(normalizeModel);
}

export async function createModel({ code, title, category, imageUrl }) {
  const safeImage =
    imageUrl ||
    `/img/modelos/${encodeURIComponent("WhatsApp Image 2026-11-27 at 13.06.35 (1).jpeg")}`;

  if (isNeonConfigured()) {
    const sql = getSql();
    const rows = await sql`
      INSERT INTO models (code, title, category, image_url, in_stock)
      VALUES (${code}, ${title}, ${category}, ${safeImage}, true)
      RETURNING id, code, title, category, image_url, in_stock
    `;
    return normalizeModel(rows[0]);
  }

  const list = await readJsonModels();
  const nextId = list.reduce((max, m) => Math.max(max, Number(m.id) || 0), 0) + 1;
  const created = {
    id: nextId,
    code,
    title,
    category,
    imageUrl: safeImage,
    inStock: true,
  };
  list.unshift(created);
  await writeJsonModels(list);
  return normalizeModel(created);
}

export async function toggleModelStock(id, inStock) {
  if (isNeonConfigured()) {
    const sql = getSql();
    const rows = await sql`
      UPDATE models
      SET in_stock = ${Boolean(inStock)}
      WHERE id = ${id}
      RETURNING id, code, title, category, image_url, in_stock
    `;
    return rows[0] ? normalizeModel(rows[0]) : null;
  }

  const list = await readJsonModels();
  let updated = null;
  const next = list.map((m) => {
    if (Number(m.id) === Number(id)) {
      updated = { ...m, inStock: Boolean(inStock) };
      return updated;
    }
    return m;
  });
  if (!updated) return null;
  await writeJsonModels(next);
  return normalizeModel(updated);
}

export async function deleteModel(id) {
  if (isNeonConfigured()) {
    const sql = getSql();
    await sql`DELETE FROM models WHERE id = ${id}`;
    return true;
  }

  const list = await readJsonModels();
  const next = list.filter((m) => Number(m.id) !== Number(id));
  await writeJsonModels(next);
  return true;
}
