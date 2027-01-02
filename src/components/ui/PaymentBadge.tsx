import { Badge } from "./Badge";

const tones = {
  Successful: "green",
  Pending: "warning",
  Failed: "danger",
  Cancelled: "neutral",
  Refunded: "neutral",
} as const;

export function PaymentBadge({ state }: { state: keyof typeof tones }) {
  return <Badge variant={tones[state]} className="font-semibold">{state}</Badge>;
}

