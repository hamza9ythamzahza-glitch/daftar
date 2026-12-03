import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { IntroSplash } from "@/components/daftar/intro";
import { AuthProvider } from "@/lib/auth/provider";
import appCss from "../styles.css?url";

const APP_NAME = "Daftar — دفتر الإسبانية والألمانية والفرنسية";

/**
 * Apply the saved theme before first paint so the intro is not a flash of the
 * wrong colours. Reads the existing `daftar-theme` key only — no writes, and
 * no other localStorage keys are touched.
 */
const THEME_BOOT = `(function(){try{if(localStorage.getItem("daftar-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    scripts: [{ children: THEME_BOOT }],
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "دفتر لتعلّم الإسبانية والألمانية والفرنسية من A1 إلى C2: النطق، والقواعد، والمفردات، والحوارات، والتمارين مع الأجوبة.",
      },
      { name: "theme-color", content: "#1c1814" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icon-180.png" },
      // Fonts are self-hosted (public/fonts) so no visitor request goes to Google.
      { rel: "stylesheet", href: "/fonts/fonts.css" },
      // Preload the faces every page paints first (body Arabic, heading Arabic, Latin text).
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/plex-ar-400-arabic.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/noto-naskh-500-700-arabic.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/source-sans-3-400-700-latin.woff2",
        crossOrigin: "anonymous",
      },
    ],
  }),
  component: () => (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <AuthProvider>
          <IntroSplash />
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
