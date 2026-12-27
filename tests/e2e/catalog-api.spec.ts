import { expect, test } from "@playwright/test";

test("lists countries and searches cities with bounded pagination", async ({
  request,
}) => {
  const countries = await request.get("/api/countries?pageSize=2");
  expect(countries.status()).toBe(200);
  expect(countries.headers()["cache-control"]).toBe("no-store");
  const page = await countries.json();
  expect(page).toMatchObject({ page: 1, pageSize: 2, total: 13 });
  expect(page.items).toHaveLength(2);

  const cities = await request.get("/api/countries/italy/cities");
  expect(cities.status()).toBe(200);
  const italy = await cities.json();
  expect(italy.total).toBe(5);
  expect(italy.items).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ id: "milan", status: "active" }),
      expect.objectContaining({ id: "rome", status: "pending" }),
    ]),
  );

  const search = await request.get("/api/countries/spain/cities?q=malaga");
  expect(search.status()).toBe(200);
  const spain = await search.json();
  expect(spain.total).toBe(1);
  expect(spain.items[0]).toMatchObject({
    id: "malaga",
    name: { es: "Málaga" },
  });

  expect((await request.get("/api/countries?pageSize=101")).status()).toBe(400);
  expect((await request.get("/api/countries?page=0")).status()).toBe(400);
  expect((await request.get("/api/countries/missing/cities")).status()).toBe(
    404,
  );
  expect((await request.post("/api/countries")).status()).toBe(405);
});

test("lists official neighborhoods and returns insufficient data for Centrale", async ({
  request,
}) => {
  const zones = await request.get("/api/cities/milan/zones?pageSize=3");
  expect(zones.status()).toBe(200);
  const page = await zones.json();
  expect(page).toMatchObject({ page: 1, pageSize: 3, total: 88 });
  expect(page.items).toHaveLength(3);
  for (const zone of page.items) expect(zone).not.toHaveProperty("geometry");

  const pending = await request.get("/api/cities/rome/zones");
  expect(pending.status()).toBe(200);
  expect(await pending.json()).toMatchObject({ total: 0, items: [] });

  const centrale = "/api/zones/milan-nil-10";
  const zone = await request.get(centrale);
  expect(zone.status()).toBe(200);
  const detail = await zone.json();
  expect(detail).toMatchObject({ id: "milan-nil-10", zoneType: "nil" });
  expect(["Polygon", "MultiPolygon"]).toContain(detail.geometry.type);

  const assessment = await request.get(`${centrale}/assessment`);
  expect(assessment.status()).toBe(200);
  expect(await assessment.json()).toEqual({
    zoneId: "milan-nil-10",
    assessment: null,
    dataStatus: "insufficient",
  });

  expect((await request.get("/api/cities/missing/zones")).status()).toBe(404);
  expect((await request.get("/api/zones/missing")).status()).toBe(404);
  expect((await request.get("/api/zones/missing/assessment")).status()).toBe(
    404,
  );
});
