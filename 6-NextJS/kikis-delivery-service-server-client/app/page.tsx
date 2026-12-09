import { getAllDeliveries } from "@/lib/services/deliveriesService";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  const [featured] = await getAllDeliveries();

  return (
    <main>
      <h2>Welcome!</h2>
      <p>Post a delivery request and Kiki takes care of the rest.</p>

      <Image
        src="/kiki.png"
        alt="A courier on a delivery"
        width={300}
        height={300}
        loading="eager"
      />
      {featured && (
        <section>
          <h3>Featured request</h3>
          <p>
            {featured.pickup} → {featured.destination} ({featured.status})
          </p>
        </section>
      )}

      <Link href="/deliveries">See all deliveries</Link>
    </main>
  );
}