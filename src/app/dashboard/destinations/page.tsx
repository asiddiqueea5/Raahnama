import { Card, CardHeader } from "@/components/ui/card";

export default function SavedDestinationsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <CardHeader title="Saved Destinations" description="Destinations you want to explore" />
      <Card glass className="text-center text-slate/60">
        No saved destinations yet.
      </Card>
    </div>
  );
}
