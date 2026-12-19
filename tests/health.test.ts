import { expect, it } from "vitest";
import packageInfo from "../package.json";
import { GET } from "../src/app/api/health/route";

it("returns the health contract", async () => {
  const response = GET();
  expect(response.status).toBe(200);
  expect(response.headers.get("cache-control")).toBe("no-store");
  expect(await response.json()).toEqual({
    status: "ok",
    name: "DeployFlow",
    version: packageInfo.version,
    environment: "test"
  });
});
