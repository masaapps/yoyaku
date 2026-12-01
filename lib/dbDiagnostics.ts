export function getDatabaseHostname(rawUrl: string | undefined = process.env.DATABASE_URL): string {
  if (!rawUrl) {
    return "";
  }

  try {
    return new URL(rawUrl).hostname;
  } catch {
    return "";
  }
}
