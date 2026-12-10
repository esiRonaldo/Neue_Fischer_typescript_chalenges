import Image from "next/image";
import Link from "next/link";
import { getAllDeliveries } from "@/lib/services/deliveriesService";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DeliveryCard } from "@/components/delivery-card";

export default async function Home() {
  const [featured] = await getAllDeliveries();

  return (
    <main className="space-y-12">
      <section className="grid items-center gap-8 sm:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold">Welcome!</h2>
          <p className="text-lg text-muted-foreground">
            Post a delivery request and Kiki takes care of the rest.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/deliveries/new"
              className={buttonVariants({ variant: "brand", size: "lg" })}
            >
              New delivery
            </Link>
            <Link
              href="/deliveries"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              See all deliveries
            </Link>
          </div>
        </div>

        <div className="mx-auto flex size-64 items-center justify-center rounded-full bg-brand/10">
          <Image
            src="/kiki.png"
            alt="Kiki flying on her broom"
            width={240}
            height={240}
            loading="eager"
          />
        </div>
      </section>

      {featured && (
        <section className="space-y-3">
          <h3>Featured request</h3>
          <DeliveryCard delivery={featured} />
        </section>
      )}
    </main>
  );
}
