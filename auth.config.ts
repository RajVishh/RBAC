import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const role = (auth?.user as any)?.role || "VIEWER";
      const pathname = nextUrl.pathname;

      const isProtected = pathname.startsWith("/dashboard");
      const isLoginPage = pathname === "/login";

      if (isProtected) {
        if (!isLoggedIn) return false; // Redirects to login page automatically

        // Granular Middleware RBAC Checks
        if (pathname.startsWith("/dashboard/audit-logs") && role !== "ADMIN") {
          return Response.redirect(new URL("/dashboard?error=unauthorized_admin", nextUrl));
        }

        if (pathname.startsWith("/dashboard/users") && role !== "ADMIN") {
          return Response.redirect(new URL("/dashboard?error=unauthorized_admin", nextUrl));
        }

        if (pathname.startsWith("/dashboard/editor") && role === "VIEWER") {
          return Response.redirect(new URL("/dashboard?error=unauthorized_editor", nextUrl));
        }

        return true;
      } else if (isLoginPage) {
        if (isLoggedIn) {
          return Response.redirect(new URL("/dashboard", nextUrl));
        }
        return true;
      }

      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.role = (token.role as string) || "VIEWER";
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  providers: [], // Configured in auth.ts
  secret: process.env.AUTH_SECRET || "supersecret_rbac_dashboard_key_wow_factor_12345",
} satisfies NextAuthConfig;
