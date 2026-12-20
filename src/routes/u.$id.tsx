import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { pageById } from "@/lib/curriculum";
import { AppShell } from "@/components/daftar/shell";
import { PageView } from "@/components/daftar/page-view";
import { SearchX } from "lucide-react";
import { buttonClass } from "@/components/ui/button-class";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export const Route = createFileRoute("/u/$id")({
  loader: ({ params }) => {
    if (!pageById.has(params.id)) throw notFound();
  },
  head: ({ params }) => {
    const page = pageById.get(params.id);
    return { meta: [{ title: page ? `${page.title} — Daftar` : "Daftar" }] };
  },
  component: UnitPage,
  notFoundComponent: Missing,
});

function UnitPage() {
  const { id } = Route.useParams();
  const page = pageById.get(id);
  return <AppShell>{page ? <PageView key={id} page={page} /> : <Missing />}</AppShell>;
}

function Missing() {
  return (
    <Card>
      <EmptyState
        icon={<SearchX className="size-7" />}
        title="هذا الدرس غير موجود"
        description="ربما تغيّر الرابط. ابحث عن الدرس في الفهرس."
        action={
          <Link to="/toc" className={buttonClass("primary", "md")}>
            افتح الفهرس
          </Link>
        }
      />
    </Card>
  );
}
