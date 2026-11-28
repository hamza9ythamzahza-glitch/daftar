import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/daftar/shell";
import { AccountView } from "@/components/daftar/account";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "حسابي — Daftar" }, { name: "robots", content: "noindex" }] }),
  component: Account,
});

function Account() {
  return (
    <AppShell>
      <AccountView />
    </AppShell>
  );
}
