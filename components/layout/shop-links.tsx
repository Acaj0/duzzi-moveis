import Link from "next/link"
import type { Collection } from "@/lib/sfcc/types"

function translateCategoryName(name: string): string {
  const translations: Record<string, string> = {
    lamps: "Luminárias",
    miscellaneous: "Diversos",
    pillows: "Almofadas",
    rugs: "Tapetes",
    seats: "Assentos",
    featured: "Destaques",
    "top-seller": "Mais Vendidos",
    shop: "Loja",
    all: "Todos",
    furniture: "Móveis",
    decor: "Decoração",
    lighting: "Iluminação",
    storage: "Armazenamento",
    tables: "Mesas",
    chairs: "Cadeiras",
    sofas: "Sofás",
    beds: "Camas",
  }

  const lowerName = name.toLowerCase()
  return translations[lowerName] || name
}

interface ShopLinksProps {
  collections: Collection[]
  align?: "left" | "right"
  label?: string
}

export function ShopLinks({
  collections,
  label = "Loja", // Traduzido para português
  align = "right",
}: ShopLinksProps) {
  return (
    <div className={align === "right" ? "text-right" : "text-left"}>
      <h4 className="font-extrabold text-2xl md:text-3xl">{label}</h4>

      <ul className="flex flex-col gap-2 leading-6 mt-6">
        {collections.map((item) => (
          <li key={item.handle}>
            <Link 
              href={`/shop/${item.handle}`} 
              prefetch
              className="text-lg md:text-xl hover:text-foreground/80 transition-colors"
            >
              {translateCategoryName(item.title)} {/* Traduzindo nomes das categorias */}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}