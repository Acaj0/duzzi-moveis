import { Badge } from "../ui/badge"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/sfcc/types"
import { AddToCart } from "../cart/add-to-cart"
import { Suspense } from "react"
import Link from "next/link"
import { translateProductName } from "@/lib/sfcc/utils"

export function FeaturedProductLabel({
  product,
  principal = false,
  className,
}: {
  product: Product
  principal?: boolean
  className?: string
}) {
  const translatedTitle = translateProductName(product.title)

  if (principal) {
    return (
      <div className={cn("p-4 bg-white w-fit md:rounded-md flex flex-col md:grid grid-cols-2 gap-y-3", className)}>
        <div className="col-span-2">
          <Badge className="capitalize font-black rounded-full">Mais Vendido</Badge>
        </div>
        <Link href={`/product/${product.handle}`} className="col-span-1 text-2xl font-semibold self-start">
          {translatedTitle}
        </Link>
        <div className="col-span-1 mb-10">
          <p className="italic text-sm font-medium mb-3">{product.tags.join(". ")}</p>
          <p className="text-sm font-medium">{product.description}</p>
        </div>
        <p className="col-span-1 md:self-end text-2xl font-semibold">
          R$ {Number(product.priceRange.minVariantPrice.amount).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
        </p>
        <Suspense fallback={null}>
          <AddToCart className="flex justify-between gap-20 pr-2" size="lg" product={product} />
        </Suspense>
      </div>
    )
  }

  return (
    <div className={cn("p-2 pl-8 bg-white w-fit rounded-md flex items-center gap-2", className)}>
      <div className="leading-4 pr-6">
        <Link href={`/product/${product.handle}`} className="inline-flex text-base font-semibold opacity-80 mb-1.5">
          {translatedTitle}
        </Link>
        <p className="text-base font-semibold">
          R$ {Number(product.priceRange.minVariantPrice.amount).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
        </p>
      </div>
      <Suspense fallback={null}>
        <AddToCart product={product} iconOnly={true} variant="default" size="icon-lg" />
      </Suspense>
    </div>
  )
}
