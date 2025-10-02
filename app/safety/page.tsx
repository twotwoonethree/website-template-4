"use client"

import { ShieldCheck, Users, Radio, Heart, AlertTriangle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Link from "next/link"

export default function SafetyPage() {
  const safetyProtocols = [
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Certified Equipment",
      description: "All gear meets international cave rescue standards and is inspected before every expedition."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Expert Guides",
      description: "Our guides are certified cave rescue specialists with 10+ years of Son Doong experience."
    },
    {
      icon: <Radio className="w-6 h-6" />,
      title: "Emergency Communication",
      description: "Satellite communication devices maintain contact with base camp and emergency services."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Medical Support",
      description: "Trained medical personnel accompany every expedition with comprehensive first aid equipment."
    }
  ]

  const requirements = [
    "Excellent physical fitness and endurance",
    "Previous caving or rock climbing experience",
    "Ability to carry 15kg backpack for extended periods",
    "Comfortable with heights and confined spaces",
    "Swimming ability for river crossings",
    "Age between 18-55 years old",
    "Medical clearance from your physician",
    "Comprehensive travel insurance"
  ]

  const emergencyProcedures = [
    {
      step: "01",
      title: "Immediate Response",
      description: "Guide team assesses situation and provides immediate first aid while maintaining group safety."
    },
    {
      step: "02", 
      title: "Communication",
      description: "Emergency services and base camp are contacted via satellite communication systems."
    },
    {
      step: "03",
      title: "Evacuation",
      description: "If needed, helicopter evacuation is coordinated from the nearest accessible point."
    },
    {
      step: "04",
      title: "Medical Care",
      description: "Injured parties are transported to the nearest medical facility with appropriate care level."
    }
  ]

  return (
    <div className="min-h-screen bg-[#0B0F12] text-white">
      {/* Hero Section */}
      <div className="relative min-h-[60vh]">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
        </div>

        <Navbar />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(60vh-120px)] px-6 text-center">
          <div className="mb-6 px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full">
            <span className="text-sm font-medium">Safety First</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6 text-balance">Your Safety is Our Priority</h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mb-12 leading-relaxed text-pretty">
            We maintain the highest safety standards in the industry with rigorous protocols, expert guides, and world-class equipment to ensure your adventure is both thrilling and secure.
          </p>
        </div>
      </div>

      {/* Safety Protocols Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">Safety Protocols</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto text-pretty">
              Our comprehensive safety measures have been developed over years of expedition experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {safetyProtocols.map((protocol, index) => (
              <div key={index} className="rounded-2xl bg-black/20 ring-1 ring-white/15 backdrop-blur p-8 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-black/30 ring-1 ring-white/20 mb-6">
                  {protocol.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{protocol.title}</h3>
                <p className="text-white/80 leading-relaxed">{protocol.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
                  Physical Requirements
                </h2>
                <p className="text-xl text-white/80 leading-relaxed text-pretty mb-8">
                  The Son Doong expedition is physically demanding and requires excellent fitness. Please review these requirements carefully before booking.
                </p>
                <div className="flex items-center gap-2 px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full w-fit">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-sm font-medium">Medical clearance required</span>
                </div>
              </div>

              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/90">{requirement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Procedures Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">Emergency Procedures</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto text-pretty">
              Our emergency response protocol ensures rapid and effective assistance in any situation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {emergencyProcedures.map((procedure, index) => (
              <div key={index} className="rounded-2xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-8">
                <div className="text-3xl font-bold text-white/60 mb-4">{procedure.step}</div>
                <h3 className="text-xl font-semibold mb-4">{procedure.title}</h3>
                <p className="text-white/80 leading-relaxed text-sm">{procedure.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-black/20 ring-1 ring-white/15 backdrop-blur p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">Ready for the Adventure?</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12 text-pretty">
              If you meet our requirements and are ready for the challenge, book your expedition today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-8 py-4 text-lg">
                <Link href="/book">Book Your Expedition</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-black/40 ring-1 ring-white/20 backdrop-blur border-0 text-white hover:bg-black/50 rounded-full px-8 py-4 text-lg"
              >
                <Link href="/contact">Ask Questions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
