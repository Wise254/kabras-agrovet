import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const getJwtSecretKey = () => {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(secret);
};

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("kabras_session")?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey(), {
      algorithms: ["HS256"],
    });
    return payload as { userId: string; email: string; role: string };
  } catch (error) {
    return null;
  }
}