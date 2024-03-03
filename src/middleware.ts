export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/", "/inventories/:path*", "/settings", "/account"],
};
