import { describe, expect, it } from "vitest";
import packageInfo from "../package.json";
import { getApplicationInfo, getEnvironment } from "../src/lib/application-info";

describe("application metadata", () => {
  it("uses the package version and application name", () => {
    expect(getApplicationInfo("development")).toEqual({
      name: "DeployFlow", version: packageInfo.version, environment: "development"
    });
  });

  it.each(["development", "test", "production"] as const)("accepts %s", (value) => {
    expect(getEnvironment(value)).toBe(value);
  });

  it("maps unknown environments to production", () => {
    expect(getEnvironment("unknown")).toBe("production");
    expect(getEnvironment(undefined)).toBe("production");
  });
});
