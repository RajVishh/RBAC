import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { prisma } from "./src/lib/prisma";
import bcrypt from "bcryptjs";

const STATIC_USERS = [
  {
    id: "user-admin",
    name: "Alex (Admin)",
    email: "admin@example.com",
    role: "ADMIN",
    password: "password",
  },
  {
    id: "user-editor",
    name: "Elena (Editor)",
    email: "editor@example.com",
    role: "EDITOR",
    password: "password",
  },
  {
    id: "user-viewer",
    name: "Victor (Viewer)",
    email: "viewer@example.com",
    role: "VIEWER",
    password: "password",
  },
];

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  ...(process.env.DATABASE_URL ? { adapter: PrismaAdapter(prisma) } : {}),
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Role Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@example.com" },
        password: { label: "Password", type: "password", placeholder: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = credentials.email as string;
        const password = credentials.password as string;

        try {
          const user = await prisma.user.findUnique({
            where: { email },
          });

          if (user && user.password) {
            const passwordsMatch = await bcrypt.compare(password, user.password);
            if (passwordsMatch) {
              try {
                await prisma.auditLog.create({
                  data: {
                    action: "USER_LOGIN",
                    resource: "Auth",
                    details: `Successful sign-in for role ${user.role}`,
                    userId: user.id,
                  },
                });
              } catch (e) {
                // Ignore audit log save error if DB is incomplete
              }
              return {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
              };
            }
          }
        } catch (dbError) {
          console.warn("Database unavailable or unseeded, falling back to secure memory credentials logic.");
        }

        const staticUser = STATIC_USERS.find((u) => u.email === email);
        if (staticUser && password === staticUser.password) {
          return {
            id: staticUser.id,
            name: staticUser.name,
            email: staticUser.email,
            role: staticUser.role,
          };
        }

        return null;
      },
    }),
  ],
});
