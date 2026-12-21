import { AccountPanel } from "@/components/account/AccountPanel";

export const metadata = { title: "Sign in", robots: { index: false } };

export default function Page() {
  return <AccountPanel page="login" />;
}
