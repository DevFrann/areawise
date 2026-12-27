import { z } from "zod";
import { repositories } from "./repositories";
const QuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(100000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(50),
  q: z.string().max(80).default(""),
});
class InvalidQuery extends Error {}
export function pageQuery(request: Request) {
  const url = new URL(request.url);
  const parsed = QuerySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) throw new InvalidQuery();
  return parsed.data;
}
export async function api(action: () => Promise<unknown>) {
  try {
    const result = await action();
    return result instanceof Response
      ? result
      : Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    if (e instanceof InvalidQuery)
      return Response.json(
        { error: "Invalid query parameters" },
        { status: 400 },
      );
    return Response.json(
      { error: "Catalog temporarily unavailable." },
      { status: 503, headers: { "Retry-After": "5" } },
    );
  }
}
export const missing = () =>
  Response.json({ error: "Not found" }, { status: 404 });
export { repositories };
