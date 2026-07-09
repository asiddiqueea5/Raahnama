import { Card, CardHeader } from "@/components/ui/card";

export function AdminPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <CardHeader title={title} description={description} />
      <Card glass>
        <p className="text-sm text-slate/60">
          Management interface ready. Connect Supabase and seed data to enable full CRUD operations.
        </p>
      </Card>
    </div>
  );
}
