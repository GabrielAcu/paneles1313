-- Ejecutar este SQL en la consola de Neon (PostgreSQL) cuando conectes DATABASE_URL en Vercel
CREATE TABLE IF NOT EXISTS models (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'marmol',
  image_url TEXT NOT NULL,
  in_stock BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Carga inicial de los 19 modelos reales de Espacio Revestido
INSERT INTO models (code, title, category, image_url, in_stock) VALUES
  ('Cód. 152', 'Mármol Blanco y Dorado', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.35%20(1).jpeg', TRUE),
  ('Cód. D-250', 'Mármol Blanco, Azul y Oro', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.39.jpeg', TRUE),
  ('Cód. 216', 'Mármol Blanco y Gris Veteado', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.37%20(3).jpeg', TRUE),
  ('Calacatta Oro', 'Mármol Blanco, Azul y Dorado', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.38%20(3).jpeg', TRUE),
  ('Negro Marquina', 'Mármol Negro Vetas Blancas', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.38%20(2).jpeg', TRUE),
  ('Gris Piedra', 'Mármol Gris Ahumado', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.38%20(1).jpeg', TRUE),
  ('Cód. 179', 'Mármol Gris Violáceo y Cobre', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.37%20(1).jpeg', TRUE),
  ('Cód. 84', 'Mármol Ondas Negro y Dorado', 'marmol', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.37.jpeg', TRUE),
  ('Cód. 221', 'Mármol Turquesa, Blanco y Oro', 'color', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.36%20(2).jpeg', TRUE),
  ('Cód. D235', 'Mármol Aguamarina y Dorado', 'color', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.37%20(2).jpeg', TRUE),
  ('Cód. 230', 'Mármol Esmeralda y Dorado', 'color', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.36%20(3).jpeg', TRUE),
  ('Cód. D-256', 'Mármol Celeste Cielo y Oro', 'color', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.37%20(4).jpeg', TRUE),
  ('Cód. D-258', 'Mármol Lila y Dorado', 'color', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.38.jpeg', TRUE),
  ('Cód. 3', 'Mármol Rosa Viejo y Oro', 'color', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.35%20(2).jpeg', TRUE),
  ('Cód. 37', 'Azulejo Subway Blanco', 'especiales', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.36.jpeg', TRUE),
  ('Cód. 103', 'Hexágonos Gris y Plata', 'especiales', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.36%20(4).jpeg', TRUE),
  ('Cód. 219', 'Símil Madera Veteada', 'especiales', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.36%20(1).jpeg', TRUE),
  ('Cód. 200', 'Hojas Doradas sobre Blanco', 'especiales', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.35%20(3).jpeg', TRUE),
  ('3D Rosa', 'Mariposas 3D Rosa Pastel', 'especiales', '/img/modelos/WhatsApp%20Image%202026-11-27%20at%2013.06.35.jpeg', TRUE);
