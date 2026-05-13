"use client";

import { useState, useTransition } from "react";
import { triggerAuditSimulationAction } from "../actions";
import { mockStore } from "@/lib/mock-store";
import { History, Plus, RefreshCw, ShieldAlert, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AuditLogItem {
  id: string;
  action: string;
  resource: string;
  details: string;
  role: string;
  userEmail: string;
  createdAt: string;
}

export function AuditLogsClient({ initialLogs }: { initialLogs: AuditLogItem[] }) {
  const [logs, setLogs] = useState<AuditLogItem[]>(initialLogs);
  const [isPending, startTransition] = useTransition();

  const handleSimulate = (action: string, resource: string, details: string) => {
    startTransition(async () => {
      await triggerAuditSimulationAction(action, resource, details);
      setLogs(mockStore.getAuditLogs());
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-neutral-100">Audit Logs</h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Track authentication events, mutations, and access denials.
          </p>
        </div>

        <Button
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => setLogs(mockStore.getAuditLogs())}
          className="text-xs border-neutral-800 text-neutral-400 hover:text-neutral-200"
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isPending ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Simulate actions */}
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleSimulate("TOKEN_RENEWAL", "Auth.js", "Token refresh cycle.")}
          className="text-xs border-neutral-800 text-neutral-400 hover:text-neutral-200"
        >
          <Plus className="w-3 h-3 mr-1.5" />
          Token Renewal
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleSimulate("RESOURCE_MUTATE", "Database", "Updated resource permissions.")}
          className="text-xs border-neutral-800 text-neutral-400 hover:text-neutral-200"
        >
          <Plus className="w-3 h-3 mr-1.5" />
          Resource Mutation
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleSimulate("ACCESS_DENIED", "Middleware", "Blocked unauthorized request.")}
          className="text-xs border-neutral-800 text-neutral-400 hover:text-neutral-200"
        >
          <ShieldAlert className="w-3 h-3 mr-1.5" />
          Access Denied
        </Button>
      </div>

      {/* Logs list */}
      <Card className="border-neutral-800 bg-neutral-900/30">
        <CardHeader className="p-5 pb-0">
          <CardTitle className="text-sm font-medium text-neutral-300">
            Events ({logs.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 mt-4">
          <div className="divide-y divide-neutral-800">
            {logs.map((log) => (
              <div key={log.id} className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-medium text-neutral-400 bg-neutral-800 px-1.5 py-0.5 rounded">
                      {log.action}
                    </span>
                    <span className="text-xs text-neutral-400">{log.resource}</span>
                    <span className="text-xs text-neutral-600 truncate hidden sm:inline">{log.details}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-neutral-600">
                    <User className="w-3 h-3" />
                    <span className="font-mono">{log.userEmail}</span>
                    <span>·</span>
                    <span className="font-mono">{log.role}</span>
                  </div>
                </div>
                <div className="text-[11px] text-neutral-600 font-mono shrink-0">
                  {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
