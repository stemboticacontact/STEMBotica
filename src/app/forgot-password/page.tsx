import { AccountPanel } from "@/components/account/AccountPanel";

export const metadata = { title: "Reset your password", robots: { index: false } };

export default function Page() {
  return <AccountPanel page="forgot-password" />;
}
