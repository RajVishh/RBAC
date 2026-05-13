import Link from "next/link";
import { auth } from "@/../auth";
import { mockStore } from "@/lib/mock-store";
import { ROLE_DESCRIPTIONS, ROLE_PERMISSIONS } from "@/lib/permissions";
import { ShieldAlert, Check, Lock, FileText, History, ArrowUpRight, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface DashboardPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage({ searchParams }: DashboardPageProps) {
  const session = await auth();
  const resolvedParams = await searchParams;
  const errorParam = resolvedParams?.error as string | undefined;

  const role = session?.user?.role || "VIEWER";
  const roleDesc = ROLE_DESCRIPTIONS[role as keyof typeof ROLE_DESCRIPTIONS] || ROLE_DESCRIPTIONS.VIEWER;
  const perms = ROLE_PERMISSIONS[role as keyof typeof ROLE_PERMISSIONS] || ROLE_PERMISSIONS.VIEWER;

  const contentItems = mockStore.getContentItems();
  const auditLogs = mockStore.getAuditLogs();

  const getErrorMessage = (err: string) => {
    if (err === "unauthorized_admin") return "This route requires Admin permissions.";
    if (err === "unauthorized_editor") return "This route requires Editor or Admin permissions.";
    return "Access denied by middleware route protection.";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-neutral-100">
            Dashboard
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Signed in as <span className="font-mono text-neutral-400">{role}</span> · {roleDesc}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/dashboard/audit-logs">
            <Button size="sm" variant="outline" className="text-xs border-neutral-800 text-neutral-400 hover:text-neutral-200">
              <History className="w-3.5 h-3.5 mr-1.5" />
              Audit Logs
            </Button>
          </Link>
          {role !== "VIEWER" && (
            <Link href="/dashboard/editor">
              <Button size="sm" className="text-xs bg-neutral-100 text-neutral-900 hover:bg-white">
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                New Content
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Access denied banner */}
      {errorParam && (
        <Alert className="border-red-900/40 bg-red-950/20 text-red-400">
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle className="text-sm font-medium">Access Denied</AlertTitle>
          <AlertDescription className="text-xs text-red-400/80">
            {getErrorMessage(errorParam)}
          </AlertDescription>
        </Alert>
      )}

      {/* Permissions */}
      <div className="flex flex-wrap gap-1.5">
        {perms.map((p) => (
          <span key={p} className="text-[11px] font-mono text-neutral-500 bg-neutral-900 border border-neutral-800 px-2 py-1 rounded flex items-center gap-1.5">
            <Check className="w-3 h-3 text-neutral-600" />
            {p}
          </span>
        ))}
        {role === "VIEWER" && (
          <span className="text-[11px] font-mono text-neutral-700 border border-dashed border-neutral-800 px-2 py-1 rounded flex items-center gap-1.5">
            <Lock className="w-3 h-3" />
            manage:users
          </span>
        )}
      </div>


      {/* Recent content */}
      <Card className="border-neutral-800 bg-neutral-900/30">
        <CardHeader className="p-5 pb-0 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-medium text-neutral-300">Recent Content</CardTitle>
          <Link href="/dashboard/editor" className="text-xs text-neutral-500 hover:text-neutral-300 flex items-center gap-1">
            View all <ArrowUpRight className="w-3 h-3" />
          </Link>
        </CardHeader>
        <CardContent className="p-0 mt-4">
          <div className="divide-y divide-neutral-800">
            {contentItems.slice(0, 4).map((item) => (
              <div key={item.id} className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-neutral-600 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-neutral-300 truncate">{item.title}</p>
                    <p className="text-[11px] text-neutral-600 font-mono">{item.updatedAt}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                    item.status === "Published"
                      ? "bg-emerald-950/40 text-emerald-500"
                      : "bg-amber-950/40 text-amber-500"
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-600">
                    {item.authorRole}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
