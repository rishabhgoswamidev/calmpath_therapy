import Container from "../Components/Container";
import { Phone } from "lucide-react";
import Button from "../Components/Button";
import Image from "next/image";
import StarReview from "../Components/StarReview";
import Link from "next/link";

const Hero = () => {
  return (
    <section id="Home" className="mb-section mt-25 lg:mt-30">
      <Container>
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-8">

          {/* LEFT SIDE */}
          <div className="flex flex-1 flex-col items-center lg:items-start text-center lg:text-left">

            {/* PHONE BADGE */}
            <Link href="https://wa.me/+912345645678?text=Hey, i wanna know the Price">
              <div className="flex gap-3 items-center bg-[#D9D9D9]/20 px-4 py-2 rounded-full w-fit mb-6">
                <Phone className="w-3 h-3 text-muted" />
                <p className="text-muted text-sm">+91 23456 45678</p>
              </div>
            </Link>

            {/* TEXT */}
            <div className="flex flex-col items-center lg:items-start">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl leading-[1.3] text-heading font-semibold max-w-xl">
                Find Relief From Anxiety, Stress & Overwhelm — Starting Today
              </h1>

              <p className="text-sm sm:text-base font-light mt-6 max-w-xl">
                You don’t have to go through this alone. Compassionate,
                confidential therapy designed to help you feel calm,
                confident, and in control again.
              </p>
            </div>

            {/* BUTTON */}
            <div className="mt-10 lg:mt-16">
              <Button />
            </div>

            {/* FEATURES */}
            <div className="text-sm text-muted flex flex-col gap-2 mt-6">
              <p>✓ Online & in-person sessions</p>
              <p>✓ Safe, confidential & judgment-free</p>
              <p>✓ Flexible scheduling</p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col items-center mt-6 lg:mt-0">
            <Image
              draggable={false}
              src="/Hero.png"
              alt="Hero image"
              width={468}
              height={468}
              className="w-[280px] sm:w-[360px] lg:w-[468px] h-auto"
            />
            <StarReview />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;