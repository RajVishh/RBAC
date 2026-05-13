import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Lazy initialize PrismaClient via Proxy to completely avoid static build evaluation sandbox errors
export const prisma = new Proxy({} as PrismaClient, {
  get(target, prop) {
    if (!globalForPrisma.prisma) {
      // Gracefully mock execution if DATABASE_URL is missing during static build trace analysis
      if (!process.env.DATABASE_URL) {
        return () => Promise.reject(new Error("Database offline during static trace"));
      }
      globalForPrisma.prisma = new PrismaClient({
        // @ts-ignore: satisfies Prisma v7 runtime datasources validation
        datasources: {
          db: {
            url: process.env.DATABASE_URL,
          },
        },
      });
    }
    const value = Reflect.get(globalForPrisma.prisma, prop);
    return typeof value === "function" ? value.bind(globalForPrisma.prisma) : value;
  },
});

if (process.env.NODE_ENV !== "production") {
  // @ts-ignore
  globalForPrisma.prisma = prisma;
}
