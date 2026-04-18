import Container from "../Components/Container"
import Button from "../Components/Button"

const FirstStep = () => {
  return (
    <section id="Contact" className="my-section">
      <Container>

        <div className="bg-[#D5DEC5] rounded-3xl lg:rounded-4xl min-h-[420px] lg:min-h-[564px] flex flex-col items-center justify-center px-6 py-12 text-center">

          <div className="flex flex-col gap-6 lg:gap-8">

            <p className="font-bold text-sm sm:text-base lg:text-xl">
              🌿 CalmPath Therapy
            </p>

            <p className="text-3xl sm:text-4xl lg:text-6xl font-normal leading-[1.2]">
              Ready to Take the First <br className="hidden sm:block" />
              Step Toward Healing?
            </p>

          </div>

          <div className="mt-8 lg:mt-20">
            <Button />
          </div>

        </div>

      </Container>
    </section>
  )
}

export default FirstStep