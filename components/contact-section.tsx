"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Calendar, User } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    contact: "",
    position: "",
    cnpj: "",
    challenge: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui você pode implementar o envio do formulário
    console.log("Form submitted:", formData)
    alert("Reunião agendada! Entraremos em contato em breve.")
    setFormData({ name: "", phone: "", contact: "", position: "", cnpj: "", challenge: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contato" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-balance">
            Entre em <span className="text-primary">Contato</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Informações dos Sócios */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold mb-6">Fale com nossos sócios</h3>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    Danilo Carvalho
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <a href="tel:+5582998014333" className="hover:text-primary transition-colors">
                      (82) 99801-4333
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    Vinicius Torres
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <a href="tel:+5582991525457" className="hover:text-primary transition-colors">
                      (82) 99152-5457
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Formulário de Contato */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Calendar className="h-6 w-6 text-primary" />
                  Marque uma reunião
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input name="name" placeholder="Nome" value={formData.name} onChange={handleChange} required />
                  </div>

                  <div>
                    <Input
                      name="phone"
                      type="tel"
                      placeholder="Celular"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      name="contact"
                      type="email"
                      placeholder="Para Contato"
                      value={formData.contact}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      name="position"
                      placeholder="Cargo Empresa"
                      value={formData.position}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      name="cnpj"
                      placeholder="CNPJ da Empresa"
                      value={formData.cnpj}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <Textarea
                      name="challenge"
                      placeholder="Qual é o principal desafio que sua empresa enfrenta hoje na área de compras? (opcional)"
                      rows={4}
                      value={formData.challenge}
                      onChange={handleChange}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Agendar Reunião
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
