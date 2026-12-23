import { getTraders } from "@/app/directory/data/listings";

export async function GET() {
  try {
    return Response.json(await getTraders());
  } catch {
    return Response.json({ error: "Trader directory unavailable" }, { status: 503 });
  }
}
