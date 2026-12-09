"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
export function WhatsAppButton() {
 const pathname = usePathname();
 const detail = pathname.startsWith("/courses/") && pathname !== "/courses/";
 return <Link href="/contact" aria-label="Contact STEMBotica" className={`fixed right-4 z-40 flex items-center gap-2 rounded-full bg-[#183D35] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#102D27] ${detail ? "bottom-24" : "bottom-5"} lg:bottom-6`}><MessageCircle className="h-5 w-5"/><span className="hidden sm:inline">Need help?</span></Link>;
}
