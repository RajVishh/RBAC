import Link from "next/link";
import { ArrowRight, Shield, Layers, KeyRound, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 text-center">
      <div className="max-w-2xl space-y-8 my-auto py-16">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs text-neutral-500 font-mono">
            <Shield className="w-3.5 h-3.5" />
            <span>Auth.js v5 · Prisma · Next.js</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-100 leading-[1.15]">
            RBAC Dashboard
          </h1>
          <p className="max-w-lg mx-auto text-neutral-400 text-sm leading-relaxed">
            Role-based access control with middleware route protection,
            granular permissions, and audit logging.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/dashboard">
            <Button className="bg-neutral-100 text-neutral-900 hover:bg-white text-sm px-6 py-5 font-medium group">
              <span>Open Dashboard</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="border-neutral-800 text-neutral-300 hover:bg-neutral-900 text-sm px-6 py-5">
              Sign In
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-neutral-800 rounded-lg overflow-hidden mt-12">
          <div className="bg-neutral-950 p-5 space-y-2">
            <Layers className="w-4 h-4 text-neutral-500" />
            <p className="text-sm font-medium text-neutral-200">Middleware Guard</p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Routes are protected at the edge before server components render.
            </p>
          </div>
          <div className="bg-neutral-950 p-5 space-y-2">
            <KeyRound className="w-4 h-4 text-neutral-500" />
            <p className="text-sm font-medium text-neutral-200">Role Permissions</p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Admin, Editor, and Viewer roles with isolated access scopes.
            </p>
          </div>
          <div className="bg-neutral-950 p-5 space-y-2">
            <Database className="w-4 h-4 text-neutral-500" />
            <p className="text-sm font-medium text-neutral-200">Audit Trail</p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Every action is logged — sign-ins, mutations, and access denials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
