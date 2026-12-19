import packageInfo from "../../package.json";

export type Environment = "development" | "test" | "production";

export function getEnvironment(value: string | undefined): Environment {
  if (value === "development" || value === "test" || value === "production") {
    return value;
  }
  return "production";
}

export function getApplicationInfo(environment = process.env.NODE_ENV) {
  return {
    name: "DeployFlow",
    version: packageInfo.version,
    environment: getEnvironment(environment)
  };
}

export function getHealth(environment = process.env.NODE_ENV) {
  return { status: "ok" as const, ...getApplicationInfo(environment) };
}
