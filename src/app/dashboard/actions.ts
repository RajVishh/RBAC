"use server";

import { auth } from "@/../auth";
import { prisma } from "@/lib/prisma";
import { mockStore } from "@/lib/mock-store";
import { revalidatePath } from "next/cache";

export async function createContentAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const role = session.user.role || "VIEWER";
  if (role === "VIEWER") {
    throw new Error("Viewers are restricted from creating contents.");
  }

  const title = formData.get("title") as string;
  const status = (formData.get("status") as "Draft" | "Published") || "Draft";

  if (!title) throw new Error("Title is required.");

  // Write to DB if reachable
  try {
    await prisma.auditLog.create({
      data: {
        action: "CREATE_CONTENT",
        resource: "Content",
        details: `Created document: "${title}" as ${status}`,
        userId: session.user.id,
      },
    });
  } catch (e) {
    // Ignore DB error for demonstration
  }

  // Update robust in-memory layer
  mockStore.addContentItem(title, status, role);
  mockStore.addAuditLog("CREATE_CONTENT", "Content", `Created document: "${title}" (${status})`, role, session.user.email || "unknown");

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/editor");
  revalidatePath("/dashboard/audit-logs");
}

export async function triggerAuditSimulationAction(actionName: string, resource: string, details: string) {
  const session = await auth();
  if (!session?.user) return { error: "Unauthorized" };

  const role = session.user.role || "VIEWER";

  try {
    await prisma.auditLog.create({
      data: {
        action: actionName,
        resource,
        details,
        userId: session.user.id,
      },
    });
  } catch (e) {
    // DB backup ignored
  }

  mockStore.addAuditLog(actionName, resource, details, role, session.user.email || "user@example.com");

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/audit-logs");

  return { success: true };
}

export async function signOutAction() {
  // SignOut action imported directly or triggered client-side
}
