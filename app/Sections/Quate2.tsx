import Container from "../Components/Container"
import Button from "../Components/Button"

const Quate2 = () => {
  return (
    <section className="mb-section mt-20 lg:mt-72">
      <Container>
        <div className="flex flex-col items-center justify-center gap-10 lg:gap-16 text-center">

          <p className="font-medium text-2xl sm:text-3xl lg:text-5xl leading-[1.3] max-w-2xl sm:max-w-4xl lg:max-w-6xl px-2">
            I believe therapy should feel safe and respectful.
            <span className="text-[#4C7A6B]">
              {" "}My goal is to create a space where you feel heard,
            </span>{" "}
            supported, and understood.
          </p>

          <Button />

        </div>
      </Container>
    </section>
  )
}

export default Quate2