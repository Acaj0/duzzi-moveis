"use client"

import type { Collection } from "@/lib/sfcc/types"
import { useParams } from "next/navigation"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Função de tradução (mesma que você já tem)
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

interface CategoryFilterProps {
  collections: Collection[]
  className?: string
}

export function CategoryFilter({ collections, className }: CategoryFilterProps) {
  const params = useParams<{ collection: string }>()

  return (
    <div className={cn("bg-muted rounded-lg py-4 px-3", className)}>
      <h3 className="font-semibold mb-4 text-lg">Categorias</h3>
      <ul className="flex flex-col gap-2">
        {collections.map((cat) => {
          const isSelected = params.collection === cat.handle
          return (
            <li key={cat.handle}>
              <Link
                className={cn(
                  "text-left w-full text-base cursor-pointer transition-all transform hover:translate-x-1 block py-1",
                  isSelected ? "font-semibold text-lg translate-x-1 text-foreground" : "text-foreground/70",
                )}
                href={`/shop/${cat.handle}`}
                aria-pressed={isSelected}
                aria-label={`Filter by category: ${translateCategoryName(cat.title)}`}
                prefetch
              >
                {translateCategoryName(cat.title)}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}