import createMiddleware from "next-intl/middleware";
import { routing } from "./src/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // /en and /de are served straight from the cache; only paths without a locale need the redirect.
  matcher: ["/((?!api|_next|_vercel|en(?:/|$)|de(?:/|$)|.*\\..*).*)"],
};
