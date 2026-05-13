import { auth } from "@/../auth";
import { mockStore } from "@/lib/mock-store";
import { createContentAction } from "../actions";
import { FileEdit, Plus, AlertCircle, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const dynamic = "force-dynamic";

export default async function ContentEditorPage() {
  const session = await auth();
  const role = session?.user?.role || "VIEWER";
  const items = mockStore.getContentItems();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-neutral-100">Content</h1>
        <p className="text-xs text-neutral-500 mt-0.5">
          Create and manage content entries. Requires Editor or Admin role.
        </p>
      </div>

      {role === "VIEWER" ? (
        <Alert className="border-red-900/40 bg-red-950/20 text-red-400">
          <AlertCircle className="h-3.5 w-3.5" />
          <AlertDescription className="text-xs">
            Your role (<code className="font-mono font-semibold">VIEWER</code>) does not have write access.
          </AlertDescription>
        </Alert>
      ) : (
        <Card className="border-neutral-800 bg-neutral-900/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-neutral-300">New Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createContentAction} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-8 space-y-1.5">
                  <Label htmlFor="title" className="text-xs text-neutral-400">Title</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="Enter document title"
                    required
                    className="bg-neutral-950 border-neutral-800 text-sm text-neutral-100 placeholder:text-neutral-600 py-4"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1.5">
                  <Label htmlFor="status" className="text-xs text-neutral-400">Status</Label>
                  <Select name="status" defaultValue="Published">
                    <SelectTrigger className="bg-neutral-950 border-neutral-800 text-sm text-neutral-100 py-4">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-900 border-neutral-800 text-neutral-100">
                      <SelectItem value="Published" className="text-sm">Published</SelectItem>
                      <SelectItem value="Draft" className="text-sm">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button type="submit" size="sm" className="bg-neutral-100 text-neutral-900 hover:bg-white text-sm px-4 py-4">
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                Create
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Content list */}
      <Card className="border-neutral-800 bg-neutral-900/30">
        <CardHeader className="p-5 pb-0">
          <CardTitle className="text-sm font-medium text-neutral-300">
            All Content ({items.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 mt-4">
          <div className="divide-y divide-neutral-800">
            {items.map((item) => (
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
