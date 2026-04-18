import { Star } from "lucide-react";
import Image from "next/image";

const StarReview = () => {
  return (
    <div className="mt-6 flex items-center gap-4">
      {/* Image Group */}
      <div className="flex -space-x-6">
        {[1, 2, 3, 4].map((num) => (
          <div
            key={num}
            className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-background"
          >
            <Image
              src={`/${num}.png`}
              alt={`client-${num}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Rating Section */}
      <div className="flex flex-col">
        <p className="text-muted text-sm">
          4.8 ★ rated by 200+ clients
        </p>

        <div className="flex">
          {[1,2,3,4,5].map((star)=>(
            <Star
              key={star}
              className="w-6 h-6 fill-amber-400 stroke-none"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StarReview;