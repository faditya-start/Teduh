import { NextResponse } from "next/server";
export const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
export const unauthorized = () => bad("Belum masuk.", 401);
export async function body<T = Record<string, unknown>>(req: Request): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    return {} as T;
  }
}
