import { getAreas } from "@/lib/areas";

const maxNames = 5;

export default async function AreaNames() {
  const areas = await getAreas();
  if (!areas?.length) return "Book a pickup from your doorstep.";

  const names = areas.slice(0, maxNames).map((area) => area.name);
  if (areas.length > maxNames) names.push("more");

  const text = new Intl.ListFormat("en-GB").format(names);
  return `Now collecting in ${text}.`;
}
