export type Role = "ADMIN" | "EDITOR" | "VIEWER";

export type Permission =
  | "view:dashboard"
  | "view:audit_logs"
  | "manage:users"
  | "edit:content"
  | "view:content";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  ADMIN: [
    "view:dashboard",
    "view:audit_logs",
    "manage:users",
    "edit:content",
    "view:content",
  ],
  EDITOR: [
    "view:dashboard",
    "edit:content",
    "view:content",
  ],
  VIEWER: [
    "view:dashboard",
    "view:content",
  ],
};

export function hasPermission(role: Role | string | undefined | null, permission: Permission): boolean {
  if (!role) return false;
  const upperRole = role.toUpperCase() as Role;
  const permissions = ROLE_PERMISSIONS[upperRole];
  return permissions ? permissions.includes(permission) : false;
}

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  ADMIN: "Full access to all resources, user management, and complete audit logs.",
  EDITOR: "Can view the dashboard, read, and modify content/database entries.",
  VIEWER: "Read-only access to protected content and basic metrics.",
};
