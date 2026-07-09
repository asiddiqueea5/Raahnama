import { Card, CardHeader } from "@/components/ui/card";

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <CardHeader title="Wishlist" description="Trips you've saved for later" />
      <Card glass className="text-center text-slate/60">
        Your wishlist is empty. Browse trips and save your favourites.
      </Card>
    </div>
  );
}
