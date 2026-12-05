import { cookies } from "next/headers";

export const ADMIN_COOKIE = "p1313_admin";

export function getAdminPin() {
  return (process.env.ADMIN_PIN || "131313").trim();
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  return Boolean(token && token === getAdminPin());
}
