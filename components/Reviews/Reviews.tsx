import type { Reviews } from "@/types/trucks";


type Props = {
    reviews: Reviews[];
};

export default function Reviews({ reviews }: Props) {
    return (
        <div>
            <h3>Reviews</h3>
            {reviews.map((rev, i) => (
                <div key={i} className="review">
                    <strong>{rev.reviewer_name}</strong>
                    <p>Rating: {rev.reviewer_rating}</p>
                    <p>{rev.comment}</p>
                </div>
            ))}
        </div>
    );
}