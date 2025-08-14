import Image from "next/image"
import { LogoSvg } from "./header/logo-svg"
import { ShopLinks } from "./shop-links"
import { SidebarLinks } from "./sidebar/product-sidebar-links"
import { getCollections } from "@/lib/sfcc"

export async function Footer() {
  const collections = await getCollections()

  return (
    <footer className="p-sides">
      <div className="w-full h-[532px] p-11 text-background bg-foreground rounded-[12px] flex flex-col justify-between">
        <div className="flex flex-col justify-end items-end g">
          <Image
            src="/images/duzzi-logo.png"
            alt="Duzzi Móveis"
            width={140}
            height={60}
            className="object-contain mb-8"
            priority
          />          
          <ShopLinks collections={collections} align="right"  />
        </div>
        <div className="flex justify-between text-muted-foreground">
          <SidebarLinks className="max-w-[450px] w-full" size="base" invert />
          <p className="text-base">{new Date().getFullYear()}© — Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  )
}
