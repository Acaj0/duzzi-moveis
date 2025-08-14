import { ShopLinks } from "../shop-links"
import type { Collection } from "@/lib/sfcc/types"

interface HomeSidebarProps {
  collections: Collection[]
}

export function HomeSidebar({ collections }: HomeSidebarProps) {
  return (
    <aside className="max-md:hidden col-span-4 h-screen sticky top-0 p-sides pt-top-spacing flex flex-col justify-start">
      <div></div>
      <ShopLinks collections={collections} />
    </aside>
  )
}
