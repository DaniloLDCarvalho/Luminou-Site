import { Card, CardContent } from "@/components/ui/card"
import { Bot, Clock, CheckCircle, Shield } from "lucide-react"

export function HowItWorksSection() {
  const benefits = [
    {
      icon: Bot,
      title: "Automação inteligente",
      description: "menos burocracia",
      color: "text-primary",
    },
    {
      icon: Clock,
      title: "Rapidez",
      description: "prazos de entrega menores",
      color: "text-primary",
    },
    {
      icon: CheckCircle,
      title: "Eficiência",
      description: "redução de erros manuais",
      color: "text-primary",
    },
    {
      icon: Shield,
      title: "Confiabilidade",
      description: "fornecedores validados",
      color: "text-primary",
    },
  ]

  return (
    <section id="como-funciona" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance">
            Como <span className="text-primary">Funciona</span>
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-16 text-pretty">
            Nossa plataforma oferece benefícios únicos para o seu negócio
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className={`h-8 w-8 ${benefit.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
