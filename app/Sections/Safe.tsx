import Container from "../Components/Container";
import { Shield, Heart, MessageCircle, Clock } from "lucide-react";
import Image from "next/image";
import Card from "../Components/Card";

const Safe = () => {
  const cards = [
    {
      icon: Shield,
      title: "Confidential & Judgment-Free",
      desc: "Your privacy and comfort are always respected.",
    },
    {
      icon: Heart,
      title: "Professional Care",
      desc: "Support grounded in empathy, respect, and proven methods.",
    },
    {
      icon: MessageCircle,
      title: "Safe Space to Speak Openly",
      desc: "Share your thoughts without fear of criticism.",
    },
    {
      icon: Clock,
      title: "Therapy at Your Pace",
      desc: "Move forward in a way that feels right for you.",
    },
  ];

  return (
    <section className="section">
      <Container>

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Why Clients Feel Safe Here
          </h2>

          <p className="mt-4 text-base sm:text-lg text-muted">
            Therapy should feel supportive, respectful <br className="hidden sm:block"/>
            and free from judgment.
          </p>
        </div>

        {/* Grid */}
        <div
          className="
            mt-16 lg:mt-24
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-[330px_480px_330px]
            auto-rows-auto
            lg:auto-rows-[220px]
            gap-6
            justify-center
          "
        >
          {/* Left Top */}
          <Card {...cards[0]} />

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden h-[260px] sm:h-[320px] lg:h-auto lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <Image
              src="/safe.png"
              alt="Safe therapy"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Top */}
          <Card {...cards[1]} />

          {/* Left Bottom */}
          <Card {...cards[2]} />

          {/* Right Bottom */}
          <Card {...cards[3]} />

        </div>

      </Container>
    </section>
  );
};

export default Safe;