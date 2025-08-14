"use client"

import { Button } from "@/components/ui/button"

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto mb-4 mt-top-spacing flex max-w-xl flex-col rounded-lg border border-border bg-white p-8 md:p-12 dark:border-neutral-800 dark:bg-black">
      <h2 className="text-xl font-bold">Ops!</h2>
      <p className="my-2">
        Houve um problema com nossa loja. Isso pode ser um problema temporário, por favor tente sua ação novamente.
      </p>
      <Button size="lg" className="mt-4" onClick={() => reset()}>
        Tentar Novamente
      </Button>
    </div>
  )
}
