import Container from "../Components/Container";
import StarReview from "../Components/StarReview";
import ReviewCard from "../Components/ReviewCard";

const Reviews = () => {
  return (
    <section className="section">
      <Container>

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            What Clients Are Saying
          </h2>

          <p className="mt-4 text-base sm:text-lg text-muted">
            Real experiences from people who have 
            <br className="hidden sm:block" /> taken their first step.
          </p>

          <div className="flex justify-center mt-4">
            <StarReview />
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="mt-12 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ReviewCard />
          
        </div>

      </Container>
    </section>
  );
};

export default Reviews;