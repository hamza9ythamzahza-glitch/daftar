import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/daftar/shell";
import { PrivacyView } from "@/components/daftar/privacy";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "سياسة الخصوصية — Daftar" }] }),
  component: Privacy,
});

function Privacy() {
  return (
    <AppShell>
      <PrivacyView />
    </AppShell>
  );
}
