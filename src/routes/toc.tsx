import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/daftar/shell";
import { TocView } from "@/components/daftar/toc";

export const Route = createFileRoute("/toc")({
  head: () => ({ meta: [{ title: "الفهرس — Daftar" }] }),
  component: Toc,
});

function Toc() {
  return (
    <AppShell>
      <TocView />
    </AppShell>
  );
}
