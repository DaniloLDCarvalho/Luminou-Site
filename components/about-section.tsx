import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, Zap } from "lucide-react"

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">
            Sobre a <span className="text-primary">Luminou</span>
          </h2>

          <Card className="mb-12">
            <CardContent className="p-8 md:p-12">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-center">
                A Luminou é uma empresa B2B que conecta construtoras a fornecedores de materiais de construção. Usamos
                automação para facilitar negociações, otimizar prazos e aumentar a eficiência na gestão de compras.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Para Construtoras</h3>
              <p className="text-muted-foreground">
                Simplifique suas compras e tenha mais controle sobre prazos e custos
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Para Fornecedores</h3>
              <p className="text-muted-foreground">Expanda seu alcance e conecte-se com mais construtoras</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Automação</h3>
              <p className="text-muted-foreground">Tecnologia que otimiza processos e reduz trabalho manual</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
