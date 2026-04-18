"use client"

import Image from "next/image"
import Container from "../Components/Container"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const items = [
  {
    title: "Anxiety & Overthinking",
    content:
      "Learn practical tools to quiet racing thoughts and feel more at ease in daily life.",
  },
  {
    title: "Stress & Burnout",
    content:
      "Restore balance, set healthy boundaries, and regain your energy and focus.",
  },
  {
    title: "Trauma & Emotional Healing",
    content:
      "Process past experiences safely and move forward with strength and resilience.",
  },
  {
    title: "Relationship & Communication",
    content:
      "Build healthier connections and improve understanding in your relationships.",
  },
]

const Help = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="Help" className="mb-section mt-20 lg:mt-72">
      <Container>

        {/* Title */}
        <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl mb-12 lg:mb-30">
          How I Can Help
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Image */}
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/help.png"
              alt="Therapist helping a client"
              width={538}
              height={572}
              className="w-[280px] sm:w-[400px] lg:w-[538px] h-auto"
            />
          </div>

          {/* Accordion */}
          <div className="space-y-6 lg:space-y-8">
            {items.map((item, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={item.title}
                  className="border-b border-muted/30 pb-5 lg:pb-6"
                >
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-semibold text-heading">
                      {item.title}
                    </h3>

                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-3"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base text-muted leading-[1.7]">
                        {item.content}
                      </p>
                    </div>
                  </div>

                </div>
              )
            })}
          </div>

        </div>
      </Container>
    </section>
  )
}

export default Help