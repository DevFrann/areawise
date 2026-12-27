import { api, repositories, missing } from "@/server/api";
export const runtime = "nodejs";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return api(async () => {
    const { id } = await params;
    return (await repositories().catalog.getZone(id)) ?? missing();
  });
}
