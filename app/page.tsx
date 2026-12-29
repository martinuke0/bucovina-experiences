import { Mountain, Utensils, Church, Camera } from "lucide-react";

const experiences = [
  { id: 1, title: "Masă tradițională la localnici", place: "Putna", price: "120 RON/pers", type: "Gastronomie" },
  { id: 2, title: "Drumeție ghidată în Obcine", place: "Câmpulung Moldovenesc", price: "80 RON", type: "Natură" },
  { id: 3, title: "Atelier de ouă încondeiate", place: "Vatra Moldoviței", price: "150 RON", type: "Cultură" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="bg-white/80 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mountain className="text-emerald-700" />
            <span className="font-semibold text-xl">Bucovina Experiences</span>
          </div>
          <button className="bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm">
            Oferă o experiență
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Bucovina, trăită cu localnicii</h1>
          <p className="text-lg text-stone-600">
            Turiștii străini descoperă Bucovina, dar oferta profesională de experiențe autentice e încă mică. Conectăm oaspeții cu familii și ghizi locali.
          </p>
        </section>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl text-center"><Utensils className="mx-auto mb-2 text-orange-600" />Mese locale</div>
          <div className="bg-white p-6 rounded-xl text-center"><Church className="mx-auto mb-2 text-stone-700" />Mănăstiri + povești</div>
          <div className="bg-white p-6 rounded-xl text-center"><Camera className="mx-auto mb-2 text-sky-600" />Foto & natură</div>
        </div>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Experiențe disponibile</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {experiences.map((e) => (
              <div key={e.id} className="bg-white p-5 rounded-xl shadow-sm">
                <p className="text-xs text-emerald-700 font-medium">{e.type}</p>
                <h3 className="font-medium mt-1">{e.title}</h3>
                <p className="text-sm text-stone-500 mt-1">{e.place}</p>
                <p className="mt-3 font-semibold">{e.price}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}