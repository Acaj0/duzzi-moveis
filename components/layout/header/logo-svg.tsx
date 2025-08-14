import Image from "next/image"

export function LogoSvg({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Image
        src="/images/duzzi-logo-black.png"
        alt="Duzzi Móveis"
        width={200}
        height={60}
        className="object-contain"
        priority
      />
    </div>
  )
}
