import { auth } from "@/../auth";
import { Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const dynamic = "force-dynamic";

export default async function UserManagementPage() {
  const session = await auth();

  const mockUsersList = [
    { id: "usr-1", name: "Alex Vance", email: "admin@example.com", role: "ADMIN", status: "Active", lastLogin: "Just now" },
    { id: "usr-2", name: "Elena Rostova", email: "editor@example.com", role: "EDITOR", status: "Active", lastLogin: "2 hours ago" },
    { id: "usr-3", name: "Victor Stone", email: "viewer@example.com", role: "VIEWER", status: "Active", lastLogin: "Yesterday" },
    { id: "usr-4", name: "Sarah Jenkins", email: "s.jenkins@corp.internal", role: "VIEWER", status: "Pending", lastLogin: "Never" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-neutral-100">Users</h1>
        <p className="text-xs text-neutral-500 mt-0.5">
          Manage user accounts. Admin only.
        </p>
      </div>

      <Card className="border-neutral-800 bg-neutral-900/30">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-neutral-800 hover:bg-transparent">
                <TableHead className="text-xs text-neutral-500 py-3">User</TableHead>
                <TableHead className="text-xs text-neutral-500 py-3">Role</TableHead>
                <TableHead className="text-xs text-neutral-500 py-3">Status</TableHead>
                <TableHead className="text-xs text-neutral-500 py-3 text-right">Last Login</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockUsersList.map((user) => (
                <TableRow key={user.id} className="border-neutral-800 hover:bg-neutral-900/50">
                  <TableCell className="py-3">
                    <p className="text-sm text-neutral-200">{user.name}</p>
                    <p className="text-[11px] text-neutral-600 font-mono">{user.email}</p>
                  </TableCell>
                  <TableCell className="py-3">
                    <span className="text-[10px] font-mono font-medium text-neutral-400 bg-neutral-800 px-1.5 py-0.5 rounded">
                      {user.role}
                    </span>
                  </TableCell>
                  <TableCell className="py-3">
                    <span className="text-xs text-neutral-400 flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        user.status === "Active" ? "bg-emerald-500" : "bg-amber-500"
                      }`} />
                      {user.status}
                    </span>
                  </TableCell>
                  <TableCell className="py-3 text-right text-xs text-neutral-500 font-mono">
                    {user.lastLogin}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
