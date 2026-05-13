// Fallback dynamic in-memory state for resilient live demonstration

export interface MockAuditLog {
  id: string;
  action: string;
  resource: string;
  details: string;
  role: string;
  userEmail: string;
  createdAt: string;
}

export interface MockContentItem {
  id: string;
  title: string;
  status: "Draft" | "Published" | "Archived";
  authorRole: string;
  updatedAt: string;
}

class MockStoreService {
  private auditLogs: MockAuditLog[] = [
    {
      id: "log-1",
      action: "SYSTEM_INIT",
      resource: "Database",
      details: "RBAC Dashboard pre-seeded starter configurations loaded.",
      role: "SYSTEM",
      userEmail: "system@localhost",
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: "log-2",
      action: "PERMISSION_GRANT",
      resource: "Roles",
      details: "Granted access permissions for core dashboard modules.",
      role: "ADMIN",
      userEmail: "admin@example.com",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
  ];

  private contentItems: MockContentItem[] = [
    {
      id: "item-1",
      title: "Enterprise SSO Integration Roadmap",
      status: "Published",
      authorRole: "ADMIN",
      updatedAt: "2026-05-12 14:30",
    },
    {
      id: "item-2",
      title: "Q3 Security Compliance Guidelines",
      status: "Draft",
      authorRole: "EDITOR",
      updatedAt: "2026-05-13 09:15",
    },
    {
      id: "item-3",
      title: "Public Platform API Architecture Notes",
      status: "Archived",
      authorRole: "EDITOR",
      updatedAt: "2026-05-01 11:00",
    },
  ];

  getAuditLogs() {
    return [...this.auditLogs].reverse();
  }

  addAuditLog(action: string, resource: string, details: string, role: string, userEmail: string) {
    const newLog: MockAuditLog = {
      id: `log-${Date.now()}`,
      action,
      resource,
      details,
      role,
      userEmail,
      createdAt: new Date().toISOString(),
    };
    this.auditLogs.push(newLog);
    return newLog;
  }

  getContentItems() {
    return [...this.contentItems];
  }

  addContentItem(title: string, status: "Draft" | "Published", authorRole: string) {
    const newItem: MockContentItem = {
      id: `item-${Date.now()}`,
      title,
      status,
      authorRole,
      updatedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
    };
    this.contentItems.unshift(newItem);
    return newItem;
  }

  updateContentStatus(id: string, newStatus: "Draft" | "Published" | "Archived") {
    const item = this.contentItems.find((i) => i.id === id);
    if (item) {
      item.status = newStatus;
      item.updatedAt = new Date().toISOString().replace("T", " ").substring(0, 16);
    }
  }
}

// Export singleton instance
export const mockStore = new MockStoreService();
