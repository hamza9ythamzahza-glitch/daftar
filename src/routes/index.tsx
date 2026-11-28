import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/daftar/shell";
import { HomeView } from "@/components/daftar/home";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <AppShell>
      <HomeView />
    </AppShell>
  );
}
