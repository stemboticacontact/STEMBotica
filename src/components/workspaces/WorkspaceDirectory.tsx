import Link from "next/link";
import { ArrowUpRight, BookOpen, Building2, ClipboardList, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { workspaceHref, workspaceIds, workspaces } from "@/data/workspaces";

const icons = {
  student: BookOpen,
  parent: Users,
  trainer: GraduationCap,
  "school-admin": Building2,
  "platform-admin": ClipboardList,
  "super-admin": ShieldCheck,
};

export function WorkspaceDirectory() {
  return (
    <section aria-labelledby="workspace-directory" className="max-w-6xl">
      <h2 id="workspace-directory" className="text-2xl font-bold text-brand-primary">
        Explore the workspaces
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
        Choose a role to see its screens and try actions with sample records. No credentials are needed.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {workspaceIds.map((id) => {
          const workspace = workspaces[id];
          const Icon = icons[id];
          return (
            <Link key={id} href={workspaceHref(id)} className="group flex h-full flex-col rounded-2xl border border-brand-primary/15 bg-white p-5 shadow-xs transition-colors hover:border-brand-primary/50 hover:bg-brand-primary-light">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-xl bg-brand-primary-light p-2.5 text-brand-primary"><Icon className="size-5" aria-hidden="true" /></span>
                <ArrowUpRight className="size-4 text-brand-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-bold text-brand-primary">{workspace.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{workspace.description}</p>
              <p className="mt-4 border-t border-brand-primary/10 pt-3 text-xs font-semibold text-brand-primary">{workspace.access}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
