import { siteConfig } from "@/data/site";

export function EmailLink() {
  const { email } = siteConfig.contact;
  return (
    <a className="underline underline-offset-4 [overflow-wrap:anywhere]" href={"mailto:" + email}>
      {email}
    </a>
  );
}
