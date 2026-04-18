import Container from "../Components/Container";
import { MessageCircleMore, Speech, Heart } from "lucide-react";
import Button from "../Components/Button";

const Reviews = () => {
  return (
    <section className="section">
      <Container>

        {/* Heading */}
        <div className="text-center flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            How to Get Started
          </h2>

          <p className="mt-4 text-base sm:text-lg text-muted">
            Getting support shouldn’t feel complicated. This simple
            <br className="hidden sm:block" />
            process helps you begin with clarity and comfort.
          </p>

          {/* Cards */}
          <div className="mt-12 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div className="flex flex-col items-center">
              <div className="bg-card w-full max-w-[300px] h-[260px] lg:h-[300px] rounded-2xl p-6 flex flex-col items-center justify-center gap-8">
                
                <div className="size-16 bg-background rounded-full flex items-center justify-center">
                  <MessageCircleMore className="w-8 h-8 text-body/80" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-xl lg:text-2xl font-semibold">
                    1. Reach Out
                  </h3>
                  <p className="text-sm lg:text-md text-muted">
                    Book a free consultation or send a message to begin.
                  </p>
                </div>

              </div>

              <p className="mt-4 text-sm text-muted">
                ✓ Online & in-person sessions
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col items-center">
              <div className="bg-card w-full max-w-[300px] h-[260px] lg:h-[300px] rounded-2xl p-6 flex flex-col items-center justify-center gap-8">
                
                <div className="size-16 bg-background rounded-full flex items-center justify-center">
                  <Speech className="w-8 h-8 text-body/80" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-xl lg:text-2xl font-semibold">
                    2. We Talk
                  </h3>
                  <p className="text-sm lg:text-md text-muted">
                    We explore what you’re experiencing and what support feels right.
                  </p>
                </div>

              </div>

              <p className="mt-4 text-sm text-muted">
                ✓ Confidential & judgment-free
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col items-center">
              <div className="bg-card w-full max-w-[300px] h-[260px] lg:h-[300px] rounded-2xl p-6 flex flex-col items-center justify-center gap-8">
                
                <div className="size-16 bg-background rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-body/80" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-xl lg:text-2xl font-semibold">
                    3. Begin Your Journey
                  </h3>
                  <p className="text-sm lg:text-md text-muted">
                    Start sessions at a pace that feels safe and comfortable.
                  </p>
                </div>

              </div>

              <p className="mt-4 text-sm text-muted">
                ✓ Flexible scheduling
              </p>
            </div>

          </div>

          {/* Button */}
          <div className="mt-12 lg:mt-20">
            <Button />
          </div>

        </div>

      </Container>
    </section>
  );
};

export default Reviews;