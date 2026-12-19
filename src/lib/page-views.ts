/**
 * Page-view writes wake Neon and burn Vercel function CPU.
 * Off by default until 1 Jan 2027 so free tiers can coast through December.
 * Force on: ENABLE_PAGE_VIEWS=true. Force off: DISABLE_PAGE_VIEWS=true.
 */
export function pageViewsEnabled(): boolean {
  if (process.env.DISABLE_PAGE_VIEWS === "true") return false;
  if (process.env.ENABLE_PAGE_VIEWS === "true") return true;
  return Date.now() >= Date.parse("2027-01-01T00:00:00.000Z");
}
