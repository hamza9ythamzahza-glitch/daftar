import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { pageById } from "@/lib/curriculum";
import { AppShell } from "@/components/daftar/shell";
import { PageView } from "@/components/daftar/page-view";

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
    <div className="rounded-2xl border border-line bg-sheet px-5 py-8 text-center">
      <p className="text-lg">هذا الدرس غير موجود.</p>
      <Link to="/toc" className="mt-3 inline-block font-semibold text-terra underline">
        افتح الفهرس
      </Link>
    </div>
  );
}
