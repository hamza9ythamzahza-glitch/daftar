import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { IS_ANDROID_APP } from "@/lib/app-target";
import appCss from "../styles.css?url";

const APP_NAME = "Daftar — دفتر الإسبانية";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "دفتر لتعلّم الإسبانية من الصفر إلى C2: النطق، والقواعد، والأفعال، والمفردات، والحوارات، والتمارين مع الأجوبة.",
      },
      { name: "theme-color", content: "#1c1814" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icon-180.png" },
      // The Android app ships its fonts (scripts/app-offline-fonts.mjs) so it works offline.
      ...(IS_ANDROID_APP
        ? [{ rel: "stylesheet", href: "/fonts/fonts.css" }]
        : [
            { rel: "preconnect", href: "https://fonts.googleapis.com" },
            {
              rel: "preconnect",
              href: "https://fonts.gstatic.com",
              crossOrigin: "anonymous" as const,
            },
            {
              rel: "stylesheet",
              href: "https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;600;700&family=Rubik:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Young+Serif&display=swap",
            },
          ]),
    ],
  }),
  component: () => (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
