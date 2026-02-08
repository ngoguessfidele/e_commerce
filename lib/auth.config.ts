import type { NextAuthConfig } from "next-auth";

// Edge-compatible auth config — NO bcryptjs, mongoose, or Node.js modules
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      if (trigger === "update" && session) {
        token.name = session.name;
        token.email = session.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role as string;
      }
      return session;
    },
    async authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = request.nextUrl.pathname.startsWith("/admin");
      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");
      const isOnAuth = request.nextUrl.pathname.startsWith("/auth");

      if (isOnAdmin) {
        if (!isLoggedIn) return false;
        return (auth.user as any).role === "admin";
      }

      if (isOnDashboard) {
        return isLoggedIn;
      }

      if (isOnAuth && isLoggedIn) {
        return Response.redirect(new URL("/", request.nextUrl));
      }

      return true;
    },
  },
  providers: [], // Providers added in the full auth.ts (Node.js runtime only)
};
