"use client"

import { Calendar, Users, DollarSign, Shield, Clock, CheckCircle, AlertCircle, CreditCard, ArrowRight, Lock, Check, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import Navbar from "@/components/navbar"
import Link from "next/link"
import { useState } from "react"

export default function BookPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedPackage, setSelectedPackage] = useState<string>("")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    emergencyContact: "",
    emergencyPhone: "",
    expeditionDate: "",
    groupSize: "1",
    dietaryRequirements: "",
    medicalConditions: "",
    experience: "",
    specialRequests: "",
    agreeTerms: false,
    agreeMedical: false,
    agreeRisk: false
  })

  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    billingAddress: "",
    city: "",
    postalCode: "",
    country: "Ireland"
  })

  const steps = [
    { id: 1, name: "Package", completed: currentStep > 1 },
    { id: 2, name: "Details", completed: currentStep > 2 },
    { id: 3, name: "Payment", completed: currentStep > 3 },
    { id: 4, name: "Confirmation", completed: false }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPaymentData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1)
    } else {
      // Handle final booking submission
      console.log("Booking submitted:", { ...formData, ...paymentData, selectedPackage })
    }
  }

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const expeditionPackages = [
    {
      id: "standard",
      name: "Standard Expedition",
      duration: "4 Days / 3 Nights",
      price: "€2,750",
      deposit: "€1,375",
      groupSize: "8-10 people",
      features: [
        "Professional guide team",
        "All safety equipment included",
        "Camping gear and meals",
        "Transportation from Phong Nha",
        "Emergency evacuation insurance",
        "Professional photography"
      ]
    },
    {
      id: "premium",
      name: "Premium Expedition",
      duration: "5 Days / 4 Nights",
      price: "€4,150",
      deposit: "€2,075",
      groupSize: "6-8 people",
      features: [
        "Everything in Standard package",
        "Extended cave exploration",
        "Private guide team",
        "Premium camping equipment",
        "Gourmet expedition meals",
        "Personal photography session",
        "Expedition documentary footage"
      ],
      popular: true
    },
    {
      id: "vip",
      name: "VIP Private Expedition",
      duration: "6 Days / 5 Nights",
      price: "€7,400",
      deposit: "€3,700",
      groupSize: "2-4 people",
      features: [
        "Completely private expedition",
        "Dedicated guide team",
        "Luxury camping setup",
        "Helicopter transport option",
        "Personal chef and meals",
        "Professional videographer",
        "Custom itinerary planning",
        "Post-expedition celebration dinner"
      ]
    }
  ]

  const availableDates = [
    { month: "February 2025", dates: ["15-18", "22-25"] },
    { month: "March 2025", dates: ["8-11", "15-18", "22-25", "29-Apr 1"] },
    { month: "April 2025", dates: ["5-8", "12-15", "19-22", "26-29"] },
    { month: "May 2025", dates: ["3-6", "10-13", "17-20", "24-27", "31-Jun 3"] },
    { month: "June 2025", dates: ["7-10", "14-17", "21-24", "28-Jul 1"] },
    { month: "July 2025", dates: ["5-8", "12-15", "19-22", "26-29"] },
    { month: "August 2025", dates: ["2-5", "9-12", "16-19", "23-26"] }
  ]

  return (
    <div className="min-h-screen bg-[#0B0F12] text-white">
      <Navbar />
      
      {/* Checkout Header */}
      <div className="relative py-8 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {currentStep > 1 && (
                <button
                  onClick={goBack}
                  className="flex items-center gap-2 px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full hover:bg-black/50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              )}
              <h1 className="text-2xl sm:text-3xl font-bold">Complete Your Booking</h1>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full">
              <Lock className="w-4 h-4" />
              <span className="text-sm">Secure Checkout</span>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between max-w-md mx-auto sm:mx-0">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors ${
                  step.completed 
                    ? 'bg-white border-white text-black' 
                    : currentStep === step.id 
                      ? 'border-white text-white' 
                      : 'border-white/30 text-white/30'
                }`}>
                  {step.completed ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <span className={`ml-2 text-sm hidden sm:inline ${
                  step.completed || currentStep === step.id ? 'text-white' : 'text-white/30'
                }`}>
                  {step.name}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-8 sm:w-12 h-px mx-2 sm:mx-4 ${
                    step.completed ? 'bg-white' : 'bg-white/30'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Checkout Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Choose Your Package</h2>
                  <div className="grid grid-cols-1 gap-4">
                    {expeditionPackages.map((pkg) => (
                      <div 
                        key={pkg.id}
                        className={`rounded-2xl p-6 cursor-pointer transition-all border-2 ${
                          selectedPackage === pkg.id
                            ? 'bg-white/5 border-white'
                            : 'bg-white/[0.02] border-white/20 hover:border-white/40'
                        } ${pkg.popular ? 'relative' : ''}`}
                        onClick={() => setSelectedPackage(pkg.id)}
                      >
                        {pkg.popular && (
                          <div className="absolute -top-3 left-6">
                            <div className="px-3 py-1 bg-white text-black rounded-full text-xs font-semibold">
                              Most Popular
                            </div>
                          </div>
                        )}
                        
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold mb-1">{pkg.name}</h3>
                            <p className="text-white/70 text-sm">{pkg.duration}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{pkg.price}</div>
                            <p className="text-white/70 text-sm">Deposit: {pkg.deposit}</p>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Users className="w-4 h-4" />
                            <span>{pkg.groupSize}</span>
                          </div>
                          <div className="text-sm text-white/80">
                            {pkg.features.slice(0, 3).join(" • ")}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-white/60">
                            {pkg.features.length - 3}+ more features
                          </span>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedPackage === pkg.id
                              ? 'bg-white border-white'
                              : 'border-white/30'
                          }`}>
                            {selectedPackage === pkg.id && (
                              <Check className="w-3 h-3 text-black" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Your Details</h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium mb-2">First Name *</label>
                        <Input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="John"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium mb-2">Last Name *</label>
                        <Input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="Doe"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address *</label>
                        <Input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="john.doe@example.com"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number *</label>
                        <Input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="+353 1 234 5678"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="expeditionDate" className="block text-sm font-medium mb-2">Preferred Date *</label>
                      <Select value={formData.expeditionDate} onValueChange={(value) => setFormData(prev => ({ ...prev, expeditionDate: value }))}>
                        <SelectTrigger className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white focus:ring-2 focus:ring-white/30">
                          <SelectValue placeholder="Select expedition date" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          {availableDates.map((month) => 
                            month.dates.map((date) => (
                              <SelectItem key={`${month.month}-${date}`} value={`${month.month} ${date}`} className="text-white hover:bg-gray-700">
                                {month.month} - {date}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Payment Information</h2>
                  <form className="space-y-6">
                    <div>
                      <label htmlFor="cardholderName" className="block text-sm font-medium mb-2">Cardholder Name *</label>
                      <Input
                        type="text"
                        id="cardholderName"
                        name="cardholderName"
                        value={paymentData.cardholderName}
                        onChange={handlePaymentChange}
                        className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-medium mb-2">Card Number *</label>
                      <div className="relative">
                        <Input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          value={paymentData.cardNumber}
                          onChange={handlePaymentChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30 pr-12"
                          placeholder="1234 5678 9012 3456"
                          required
                        />
                        <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium mb-2">Expiry Date *</label>
                        <Input
                          type="text"
                          id="expiryDate"
                          name="expiryDate"
                          value={paymentData.expiryDate}
                          onChange={handlePaymentChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="MM/YY"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="cvv" className="block text-sm font-medium mb-2">CVV *</label>
                        <Input
                          type="text"
                          id="cvv"
                          name="cvv"
                          value={paymentData.cvv}
                          onChange={handlePaymentChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="123"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="billingAddress" className="block text-sm font-medium mb-2">Billing Address *</label>
                      <Input
                        type="text"
                        id="billingAddress"
                        name="billingAddress"
                        value={paymentData.billingAddress}
                        onChange={handlePaymentChange}
                        className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                        placeholder="123 Main Street"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="city" className="block text-sm font-medium mb-2">City *</label>
                        <Input
                          type="text"
                          id="city"
                          name="city"
                          value={paymentData.city}
                          onChange={handlePaymentChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="Dublin"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="postalCode" className="block text-sm font-medium mb-2">Postal Code *</label>
                        <Input
                          type="text"
                          id="postalCode"
                          name="postalCode"
                          value={paymentData.postalCode}
                          onChange={handlePaymentChange}
                          className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/30"
                          placeholder="D01 A1B2"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="country" className="block text-sm font-medium mb-2">Country *</label>
                        <Select value={paymentData.country} onValueChange={(value) => setPaymentData(prev => ({ ...prev, country: value }))}>
                          <SelectTrigger className="bg-white/5 ring-1 ring-white/20 backdrop-blur border-0 text-white focus:ring-2 focus:ring-white/30">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-600">
                            <SelectItem value="Ireland" className="text-white hover:bg-gray-700">Ireland</SelectItem>
                            <SelectItem value="United Kingdom" className="text-white hover:bg-gray-700">United Kingdom</SelectItem>
                            <SelectItem value="France" className="text-white hover:bg-gray-700">France</SelectItem>
                            <SelectItem value="Germany" className="text-white hover:bg-gray-700">Germany</SelectItem>
                            <SelectItem value="Other" className="text-white hover:bg-gray-700">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Continue Button */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <Button 
                onClick={handleSubmit}
                disabled={currentStep === 1 && !selectedPackage}
                className="w-full bg-white text-black hover:bg-white/90 rounded-lg py-4 text-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentStep === 3 ? 'Complete Payment' : 'Continue'}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-6 sticky top-8">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              
              {selectedPackage && (
                <div className="space-y-4">
                  {(() => {
                    const pkg = expeditionPackages.find(p => p.id === selectedPackage)
                    return pkg ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold">{pkg.name}</h4>
                            <p className="text-sm text-white/70">{pkg.duration}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{pkg.price}</div>
                          </div>
                        </div>
                        
                        <div className="border-t border-white/10 pt-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm">Subtotal:</span>
                            <span>{pkg.price}</span>
                          </div>
                          <div className="flex justify-between items-center text-lg font-bold border-t border-white/10 pt-2">
                            <span>Deposit Due Today:</span>
                            <span>{pkg.deposit}</span>
                          </div>
                          <p className="text-xs text-white/60 mt-2">
                            Remaining €{parseInt(pkg.price.replace('€', '').replace(',', '')) - parseInt(pkg.deposit.replace('€', '').replace(',', ''))} due 30 days before departure
                          </p>
                        </div>

                        {formData.expeditionDate && (
                          <div className="border-t border-white/10 pt-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Date:</span>
                              <span className="text-sm">{formData.expeditionDate}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : null
                  })()}
                </div>
              )}

              {!selectedPackage && (
                <div className="text-center py-8 text-white/60">
                  <p>Select a package to see pricing details</p>
                </div>
              )}

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <Shield className="w-4 h-4" />
                  <span>Secure payment processing</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle className="w-4 h-4" />
                  <span>Free cancellation up to 60 days</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <Lock className="w-4 h-4" />
                  <span>Your data is protected</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
