import NextAuth from "next-auth";
import { authConfig } from "./lib/auth.config";

// Edge-compatible auth for middleware (no bcryptjs/mongoose imports)
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/auth/:path*", "/checkout/:path*"],
};
