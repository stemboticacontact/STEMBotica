"use client";
import { Modal } from "@/components/ui/Modal";
import { Account, Navigation } from "./Navigation";
import { siteConfig } from "@/data/site";
export function MobileDrawer({ onClose }: { onClose: () => void }) {
  return (
    <Modal label="Menu" close={onClose} style="ml-auto h-dvh max-h-dvh! max-w-sm">
      <Navigation close={onClose} />
      <div className="mt-6 space-y-5">
        <Account close={onClose} />
        <a
          className="flex min-h-11 items-center justify-center text-center text-sm underline"
          href={siteConfig.mainSiteUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Back to main site ↗
        </a>
      </div>
    </Modal>
  );
}
