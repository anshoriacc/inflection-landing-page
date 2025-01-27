import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="bg-background flex min-h-[calc(100dvh-60px)] flex-col items-center justify-center gap-2">
      <h2 className="font-lora text-2xl font-semibold">Not Found</h2>

      <p>Could not find requested resource</p>

      <Button asChild>
        <Link href="/">Return Home</Link>
      </Button>
    </main>
  );
}
