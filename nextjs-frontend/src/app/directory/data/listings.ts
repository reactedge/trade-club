import "server-only";
import { z } from "zod";

const trader = z.object({
  id: z.string().trim().min(1).regex(/^[^|]+$/),
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  categories: z.array(z.string()).default([]),
  description: z.string().default(""),
  website: z.httpUrl().nullish().transform(value => value ?? undefined),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  rating: z.number().min(0).max(5).optional(),
  featured: z.boolean().optional().catch(false),
  verified: z.boolean().optional().catch(false),
});

export type Trader = z.infer<typeof trader>;
const catalogue = z.array(trader).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);

async function fetchTraders() {
  const origin = process.env.MEMBER_API_ORIGIN || "http://127.0.0.1:8100";
  const url = new URL("/members", origin);
  url.searchParams.set("directory", process.env.MEMBER_API_DIRECTORY?.trim() || "tradehome");
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`Directory returned HTTP ${response.status}`);
  return catalogue.parse(await response.json());
}

// Share concurrent reads, but let local catalogue edits appear on the next request.
let snapshot: { expires: number; traders: Promise<Trader[]> } | undefined;

export function getTraders() {
  if (!snapshot || snapshot.expires <= Date.now()) {
    snapshot = {
      expires: Date.now() + 3_600_000,
      traders: fetchTraders()
        .then(traders => {
          if (process.env.NODE_ENV === "development") snapshot = undefined;
          return traders;
        })
        .catch(error => {
          snapshot = undefined;
          throw error;
        }),
    };
  }
  return snapshot.traders;
}
