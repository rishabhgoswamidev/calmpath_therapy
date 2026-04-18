"use client"

import Container from "../Components/Container"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const items = [
  {
    title: "Is everything I share confidential?",
    content:
      "Yes. Your privacy is respected at all times. Everything discussed in sessions remains confidential, creating a safe space for open and honest conversation.",
  },
  {
    title: "What happens during the first session?",
    content:
      "Restore balance, set healthy boundaries, and regain your energy and focus.",
  },
  {
    title: "How many sessions will I need?",
    content:
      "Process past experiences safely and move forward with strength and resilience.",
  },
  {
    title: "Will therapy really help me?",
    content:
      "Build healthier connections and improve understanding in your relationships.",
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="FAQs" className="my-section">
      <Container>

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Your questions. Answered.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-muted">
            Not sure what to expect? These answers might help you feel
            <br className="hidden sm:block" />
            more confident as you begin.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex justify-center">
          <div className="mt-12 lg:mt-25 max-w-4xl w-full">

            <div className="space-y-6 lg:space-y-8">
              {items.map((item, index) => {
                const isOpen = openIndex === index

                return (
                  <div
                    key={item.title}
                    className="border-b border-muted/30 pb-6 lg:pb-8"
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
                          ? "grid-rows-[1fr] opacity-100 mt-4"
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
        </div>

      </Container>
    </section>
  )
}

export default FAQ