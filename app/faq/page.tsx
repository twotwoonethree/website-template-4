"use client"

import { Plus, Minus, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Link from "next/link"
import { useState } from "react"

export default function FAQPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqCategories = [
    {
      category: "Expedition Details",
      faqs: [
        {
          question: "How physically demanding is the Son Doong expedition?",
          answer: "The Son Doong expedition requires excellent physical fitness. You'll trek 15+ kilometers through jungle terrain, rappel down 80-meter drops, and navigate underground rivers. Participants must be able to carry a 15kg backpack and have prior caving or trekking experience. We recommend training for 3-6 months before your expedition."
        },
        {
          question: "How long is the expedition?",
          answer: "The complete expedition lasts 4 days and 3 nights. This includes 2 days of trekking through the jungle to reach the cave entrance, 1 day exploring inside Son Doong Cave, and 1 day trekking back to base camp."
        },
        {
          question: "What is the group size?",
          answer: "To minimize environmental impact and ensure safety, expeditions are limited to a maximum of 10 participants plus our guide team. This intimate group size allows for personalized attention and a more immersive experience."
        },
        {
          question: "When can I visit Son Doong Cave?",
          answer: "Expeditions run only during the dry season from February to August. The cave is inaccessible during monsoon season due to flooding and dangerous conditions. Weather conditions are monitored continuously for safety."
        }
      ]
    },
    {
      category: "Booking & Pricing",
      faqs: [
        {
          question: "What is included in the expedition price?",
          answer: "Your expedition includes all permits and fees, professional guides, safety equipment, camping gear, meals during the expedition, transportation from Phong Nha, emergency evacuation insurance, professional photography services, and return flights from Dublin to Hanoi. Personal items like clothing and toiletries are not included."
        },
        {
          question: "How do I book a spot on the expedition?",
          answer: "Book 6-12 months in advance through our website as spots fill up quickly. A 50% deposit secures your spot, with final payment due 30 days before departure. We accept major credit cards and bank transfers."
        },
        {
          question: "What is the cancellation policy?",
          answer: "Under EU consumer protection laws, you have 14 days to cancel after booking for a full refund. Cancellations more than 60 days before departure receive a full refund minus a 10% processing fee. Cancellations 30-60 days before receive 50% refund. Cancellations less than 30 days are non-refundable unless due to medical emergency with documentation."
        },
        {
          question: "Do you offer payment plans?",
          answer: "Yes, we offer flexible payment plans for bookings made 6+ months in advance. You can split the total cost into 3-4 installments. Contact our team to set up a payment schedule that works for you."
        }
      ]
    },
    {
      category: "Safety & Requirements",
      faqs: [
        {
          question: "Is it safe to explore Son Doong Cave?",
          answer: "Safety is our absolute priority. All guides are certified cave rescue specialists with 10+ years of experience. We use professional-grade equipment, maintain constant communication with base camp, and have comprehensive emergency protocols including helicopter evacuation capabilities."
        },
        {
          question: "What are the age requirements?",
          answer: "Participants must be between 18-55 years old. Minors under 18 require special permission and must be accompanied by a parent or guardian. Age limits exist due to the physical demands and safety requirements of the expedition."
        },
        {
          question: "Do I need medical clearance?",
          answer: "Yes, all participants must provide medical clearance from a physician within 30 days of departure. This should confirm you're physically fit for strenuous activity and have no conditions that could be dangerous in remote locations."
        },
        {
          question: "What if someone gets injured during the expedition?",
          answer: "Our guides are trained in wilderness first aid and carry comprehensive medical supplies. We have satellite communication for emergency services and helicopter evacuation capabilities from the nearest accessible point. All participants are covered by emergency evacuation insurance."
        }
      ]
    },
    {
      category: "Equipment & Preparation",
      faqs: [
        {
          question: "What equipment is provided vs. what do I need to bring?",
          answer: "We provide all technical caving equipment (helmets, headlamps, ropes, harnesses), camping gear, and safety equipment. You need to bring personal clothing, hiking boots, toiletries, and any personal medications. A detailed gear list is provided upon booking."
        },
        {
          question: "What type of physical training should I do?",
          answer: "Focus on cardiovascular fitness, leg strength, and carrying weighted packs. Include hiking with a 15kg backpack, stair climbing, swimming, and basic rock climbing or rope work if possible. We recommend starting training 3-6 months before your expedition."
        },
        {
          question: "What should I pack for the expedition?",
          answer: "Pack lightweight, quick-dry clothing, sturdy hiking boots, rain gear, personal toiletries, any medications, and a small personal camera. Detailed packing lists with recommended brands and specifications are provided after booking."
        },
        {
          question: "Can I bring my own camera equipment?",
          answer: "Yes, but equipment must be waterproof and suitable for cave conditions. We recommend action cameras or waterproof cases for regular cameras. Professional photography services are included, so you can focus on the experience while still getting amazing photos."
        }
      ]
    },
    {
      category: "Travel Requirements for Europeans",
      faqs: [
        {
          question: "Do I need a visa to visit Vietnam?",
          answer: "Irish and EU citizens can visit Vietnam visa-free for up to 45 days for tourism purposes. However, we recommend checking current requirements with the Vietnamese embassy as policies can change. Your passport must be valid for at least 6 months from entry date."
        },
        {
          question: "What vaccinations do I need?",
          answer: "No vaccinations are mandatory for entry from Europe, but we strongly recommend hepatitis A, hepatitis B, typhoid, and Japanese encephalitis. Malaria prophylaxis may be recommended depending on the season. Consult your GP or travel clinic at least 6 weeks before departure."
        },
        {
          question: "How do I get to Vietnam from Ireland/Europe?",
          answer: "We arrange flights from Dublin to Hanoi via connecting flights (usually through Amsterdam, Frankfurt, or Paris). Flight time is approximately 14-16 hours including connections. We can also arrange departures from other European cities upon request."
        },
        {
          question: "What about travel insurance?",
          answer: "Comprehensive travel insurance including adventure activities coverage is mandatory. We can recommend EU-based insurers that specifically cover extreme sports and cave exploration. Your European Health Insurance Card (EHIC) provides basic coverage but is not sufficient for this expedition."
        },
        {
          question: "Are there any import restrictions I should know about?",
          answer: "Standard EU customs rules apply for your return. Vietnam has strict regulations on certain medications, so bring prescriptions and original packaging. Photography equipment is generally fine but valuable items should be declared. We provide a detailed customs guide upon booking."
        }
      ]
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
            backgroundImage: "url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
        </div>

        <Navbar />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(60vh-120px)] px-6 text-center">
          <div className="mb-6 px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full">
            <span className="text-sm font-medium">Get Answers</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6 text-balance">Frequently Asked Questions</h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mb-12 leading-relaxed text-pretty">
            Everything you need to know about the Son Doong expedition, from planning your trip to what to expect during the adventure.
          </p>
        </div>
      </div>

      {/* FAQ Categories */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-center">{category.category}</h2>
              
              <div className="space-y-4">
                {category.faqs.map((faq, faqIndex) => {
                  const globalIndex = categoryIndex * 100 + faqIndex // Unique index across all categories
                  return (
                    <div
                      key={faqIndex}
                      className="rounded-2xl bg-white/5 ring-1 ring-white/10 backdrop-blur overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFaq(globalIndex)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                      >
                        <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                        {openFaq === globalIndex ? (
                          <Minus className="w-5 h-5 flex-shrink-0" />
                        ) : (
                          <Plus className="w-5 h-5 flex-shrink-0" />
                        )}
                      </button>
                      {openFaq === globalIndex && (
                        <div className="px-6 pb-6">
                          <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-black/20 ring-1 ring-white/15 backdrop-blur p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-black/30 ring-1 ring-white/20 mb-6">
              <HelpCircle className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">Still Have Questions?</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12 text-pretty">
              Our expedition team is here to help. Get in touch and we'll answer any questions about your Son Doong adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-8 py-4 text-lg">
                <Link href="/contact">Contact Our Team</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-black/40 ring-1 ring-white/20 backdrop-blur border-0 text-white hover:bg-black/50 rounded-full px-8 py-4 text-lg"
              >
                <Link href="/book">Book Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
