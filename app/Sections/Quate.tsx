import Container from "../Components/Container"
import Button from "../Components/Button"

const Quate = () => {
  return (
    <section className="my-section">
      <Container>
        <div className="flex flex-col items-center justify-center gap-10 lg:gap-16 text-center">
          
          <p className="font-medium text-2xl sm:text-3xl lg:text-5xl leading-[1.3] max-w-2xl sm:max-w-3xl lg:max-w-5xl px-2">
            If life feels overwhelming, know that
            <span className="text-[#4C7A6B]"> you’re not alone.</span> 
            {" "}Reaching out can be the first step toward clarity and peace.
          </p>

          <Button />

        </div>
      </Container>
    </section>
  )
}

export default Quate