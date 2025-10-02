"use client"

import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Navbar from "@/components/navbar"
import Link from "next/link"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      primary: "europe@sondoong.com",
      secondary: "We reply within 24 hours"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us (Ireland)",
      primary: "+353 1 234 5678",
      secondary: "Mon-Fri 9AM-5PM (GMT)"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "European Office",
      primary: "Dublin, Ireland",
      secondary: "Serving all EU travelers"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Office Hours (GMT)",
      primary: "Monday - Friday: 9:00 AM - 5:00 PM",
      secondary: "Saturday: 10:00 AM - 2:00 PM"
    }
  ]

  const teamMembers = [
    {
      name: "Liam O'Connor",
      role: "European Operations Manager",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      bio: "Dublin-based coordinator for EU travelers"
    },
    {
      name: "David Luong",
      role: "Lead Expedition Guide",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      bio: "10+ years guiding Son Doong expeditions"
    },
    {
      name: "Dr. Emma Murphy",
      role: "European Medical Coordinator",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      bio: "Irish medical doctor specializing in travel medicine"
    }
  ]

  const inquiryTypes = [
    "General Information",
    "Expedition Booking",
    "Safety Questions", 
    "Equipment Inquiries",
    "Group Bookings",
    "Media Requests",
    "Partnership Opportunities",
    "Other"
  ]

  return (
    <div className="min-h-screen bg-[#0B0F12] text-white">
      {/* Hero Section */}
      <div className="relative min-h-[60vh]">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
        </div>

        <Navbar />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(60vh-120px)] px-6 text-center">
          <div className="mb-6 px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full">
            <span className="text-sm font-medium">Get in Touch</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6 text-balance">Contact Our Team</h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mb-12 leading-relaxed text-pretty">
            Have questions about the Son Doong expedition? Our experienced team is here to help plan your adventure of a lifetime.
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="rounded-2xl bg-black/20 ring-1 ring-white/15 backdrop-blur p-8 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-black/30 ring-1 ring-white/20 mb-6">
                  {info.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{info.title}</h3>
                <p className="text-white/90 font-medium mb-2">{info.primary}</p>
                <p className="text-white/70 text-sm">{info.secondary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Team */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">Send Us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                        placeholder="+353 1 234 5678"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium mb-2">
                        Inquiry Type *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white focus:ring-2 focus:ring-white/30 focus:outline-none"
                        required
                      >
                        <option value="">Select inquiry type</option>
                        {inquiryTypes.map((type) => (
                          <option key={type} value={type} className="bg-gray-800 text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30 resize-none"
                      placeholder="Tell us about your expedition interests, questions, or special requirements..."
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-white text-black hover:bg-white/90 rounded-lg py-4 text-lg font-semibold flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Team Section */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">Meet Our Team</h2>
                <p className="text-xl text-white/80 leading-relaxed mb-8 text-pretty">
                  Our experienced team combines decades of caving expertise with a passion for sharing Son Doong's wonders safely.
                </p>

                <div className="space-y-6">
                  {teamMembers.map((member, index) => (
                    <div key={index} className="rounded-2xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="text-lg font-semibold">{member.name}</h4>
                          <p className="text-white/70">{member.role}</p>
                        </div>
                      </div>
                      <p className="text-white/80 text-sm leading-relaxed mb-4">{member.bio}</p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="bg-black/40 ring-1 ring-white/20 backdrop-blur border-0 text-white hover:bg-black/50 rounded-lg flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Contact {member.name.split(' ')[0]}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-red-900/20 ring-1 ring-red-500/20 backdrop-blur p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-balance">Emergency Contact</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8 text-pretty">
              If you're currently on an expedition and need emergency assistance, use these contacts immediately. Our European office coordinates with local Vietnamese emergency services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-4 text-lg"
              >
                EU Emergency Line: +353 1 999 0000
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-black/40 ring-1 ring-white/20 backdrop-blur border-0 text-white hover:bg-black/50 rounded-full px-8 py-4 text-lg"
              >
                Vietnam Direct: +84 911 123 456
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-black/20 ring-1 ring-white/15 backdrop-blur p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">Ready to Begin Your Adventure?</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12 text-pretty">
              Don't wait - expedition spots are limited and fill up quickly. Book your Son Doong experience today.
            </p>
            <Button asChild size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-8 py-4 text-lg">
              <Link href="/book">Book Your Expedition</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
