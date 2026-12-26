import type { Operator } from "@/types/people";
import { formatCount } from "./format";

export const getDeactivateText = ({ openCount }: Operator) => {
  const text = "Inactive operators can’t log in or get new pickups.";
  if (openCount === 0) return text;

  return `${text} There ${openCount === 1 ? "is" : "are"} still ${formatCount(openCount, "open request")} here, so move the ones that haven’t been collected to another operator.`;
};
