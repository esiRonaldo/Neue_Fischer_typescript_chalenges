import { getAllDeliveries } from "@/lib/services/deliveriesService";
import Link from "next/link";

export default function Home() {
  const [featured] = getAllDeliveries();

  return (
    <main>
      <h2>Welcome!</h2>
      <p>Post a delivery request and Kiki takes care of the rest.</p>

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