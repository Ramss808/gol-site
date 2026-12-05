import Image from "next/image";
import Reveal from "@/components/Reveal";
import { getPayloadClient, imageUrl, type ClientDoc } from "@/lib/payload";

export default async function ClientLogos() {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "clients",
    limit: 100,
    sort: "order",
    where: { showOnHome: { equals: true } },
  });
  const clients = docs as unknown as ClientDoc[];

  if (clients.length === 0) return null;

  return (
    <section className="border-y bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-brand-900">
            مشتریان و همکاران ما
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
            مجموعه‌های بزرگ صنعتی که به توان فنی ما اعتماد کرده‌اند.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 items-center gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">          {clients.map((client) => {
            const src = imageUrl(client.logo);
            return (
              <li
                             
                key={client.id}
                className="flex h-36 items-center justify-center"
              >
              
                {src ? (
                                    <Image
                    src={src}
                    alt={client.name}
                    width={240}
                    height={240}
                    className="h-auto max-h-32 w-auto max-w-full object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                ) : (
                  <span className="text-center text-sm font-bold text-gray-500">
                    {client.name}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}