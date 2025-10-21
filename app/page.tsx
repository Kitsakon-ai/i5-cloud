import { PrismaClient } from "@prisma/client";

// app/page.tsx
// 5-image gallery (Blue–White theme) with modern hover effects
// Server Component friendly (no onClick)

interface Photo {
  id: number;
  name: string;
  info: string;
  url: string;
}

export default async function Page() {
  const prisma = new PrismaClient();
  const data: Photo[] = await prisma.photo.findMany();

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-white text-sky-950 antialiased">
      {/* Header */}
      <header className="bg-gradient-to-r from-sky-700 via-sky-600 to-sky-500 text-white shadow-lg">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-extrabold tracking-tight drop-shadow-md">
            ART APP ON CLOUD ☁️
          </h1>
        </div>
      </header>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((p, index) => (
            <article
              key={p.id}
              className="group relative overflow-hidden rounded-3xl border border-sky-100 bg-white/80 backdrop-blur-sm shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Floating gradient overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-sky-900/40 via-sky-700/20 to-transparent z-10" />

              {/* Image */}
              <img
                src={p.url}
                alt={p.name}
                className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                <h2 className="text-xl font-semibold drop-shadow-md">{p.name}</h2>
                <p className="text-sm text-sky-100/90 mt-1">{p.info}</p>
              </div>

              {/* Static card bottom info */}
              <div className="p-5 mt-2">
                <div className="flex justify-between items-center">
                  <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-200">
                    #{String(p.id).padStart(2, "0")}
                  </span>
                  <a
                    href="#"
                    className="text-xs font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-4"
                    aria-label={`More about ${p.name}`}
                  >
                    View
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sky-100 bg-gradient-to-r from-sky-50 to-sky-100">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-sky-800">
          66310233 กฤษกร สังข์ทอง  ❤️ 
        </div>
      </footer>
    </main>
  );
}
