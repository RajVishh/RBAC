import { mockStore } from "@/lib/mock-store";
import { AuditLogsClient } from "./client";

export const dynamic = "force-dynamic";

export default async function AuditLogsPage() {
  const logs = mockStore.getAuditLogs();

  return <AuditLogsClient initialLogs={logs} />;
}
