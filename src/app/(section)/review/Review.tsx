// Reviews.tsx (Server Component)
import { ReviewsCarousel } from "./ReviewCarousal";
import { ReviewService } from "./ReviewService";

const Reviews = async () => {
  // Fetch reviews server-side
  const response = await ReviewService.getReviewData();
  const reviews = response?.reviews ?? [];

  // const reviews = ReviewService.getExampleReviews();

  return (
    <section className="relative w-full bg-white py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {reviews.length > 0 && <ReviewsCarousel reviews={reviews} />}
      </div>
    </section>
  );
};

export default Reviews;
