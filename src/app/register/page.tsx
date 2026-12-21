import { AccountPanel } from "@/components/account/AccountPanel";

export const metadata = { title: "Create a personal account", robots: { index: false } };

export default function Page() {
  return <AccountPanel page="register" />;
}
