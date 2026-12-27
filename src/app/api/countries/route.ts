import { api, pageQuery, repositories } from "@/server/api";
export const runtime = "nodejs";
export async function GET(request: Request) {
  return api(() => repositories().catalog.listCountries(pageQuery(request)));
}
