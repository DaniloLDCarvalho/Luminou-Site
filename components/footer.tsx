import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Image src="/images/logo.png" alt="Luminou Logo" width={32} height={32} className="rounded-lg" />
            <span className="text-2xl font-bold">Luminou</span>
          </div>

          <p className="text-background/80 mb-8">Automatizando a compra de materiais de construção para construtoras</p>

          <div className="border-t border-background/20 pt-8">
            <p className="text-background/60 text-sm">© 2025 Luminou. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
