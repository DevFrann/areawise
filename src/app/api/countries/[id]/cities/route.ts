import { api, pageQuery, repositories, missing } from "@/server/api";
export const runtime = "nodejs";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return api(async () => {
    const { id } = await params;
    const { catalog } = repositories();
    if (!(await catalog.getCountry(id))) return missing();
    return catalog.listCities(id, pageQuery(request));
  });
}
