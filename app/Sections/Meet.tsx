import Image from "next/image";
import Container from "../Components/Container";
import Button from "../Components/Button";

const Meet = () => {
  return (
    <section id="About" className="mt-section">
      <Container>
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-30">

          {/* Image */}
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/help.png"
              alt="Therapist helping a client"
              width={450}
              height={350}
              className="w-[280px] sm:w-[350px] lg:w-[450px] h-auto"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-between text-center lg:text-left">

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl">
                Meet Your Therapist
              </h2>

              <p className="mt-4 text-base sm:text-lg max-w-lg mx-auto lg:mx-0">
                Hi, I’m Anshika. I help people navigate anxiety, stress, and life
                transitions with compassion and practical support.
              </p>

              <div className="mt-6 lg:mt-8 flex justify-center lg:justify-start">
                <Button />
              </div>
            </div>

            {/* Tags */}
            <div className="grid mt-10 lg:mt-20 grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="flex justify-center items-center bg-card px-4 py-2 rounded-full">
                <p className="text-muted text-sm text-center">
                  Certified Clinical Hypnotherapist
                </p>
              </div>

              <div className="flex justify-center items-center bg-card px-4 py-2 rounded-full">
                <p className="text-muted text-sm text-center">
                  8+ Years Experience
                </p>
              </div>

              <div className="flex justify-center items-center bg-card px-4 py-2 rounded-full">
                <p className="text-muted text-sm text-center">
                  Anxiety & Stress Specialist
                </p>
              </div>

              <div className="flex justify-center items-center bg-card px-4 py-2 rounded-full">
                <p className="text-muted text-sm text-center">
                  Evidence-Based Approach
                </p>
              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default Meet;