import { getSingleCamp } from "@/lib/api";
import Image from "next/image";
import css from "./TrucksCart.module.css"
import Tabs from "@/components/Tabs/Tabs";
import BookingForm from "@/components/BookingForm/BookingForm";

type Props = {
    params: Promise<{ id: string }>;
};

const TrucksCart = async ({ params }: Props) => {
    const { id } = await params;
    const response = await getSingleCamp(id);
    return (
        <div className={css.cardWrap}>
            <h3 className={css.titleId}>{response.name}</h3>
            <div className={css.ratingWrap}>
                <Image className={css.star} src="/star.svg" alt="star" width={16} height={16} />
                <p className={css.rating}>{response.rating}({response.reviews.length} Reviews)</p>
                <p className={css.location}><Image src="/Location.svg" alt="star" width={16} height={16}/> {response.location}</p>
            </div>
            <p className={css.price}>€{response.price}.00</p>
            <ul className={css.cardList}>
                {response.gallery.map((img) => (
                    <li key={img.thumb}>
                    <Image
                        className={css.cardImg}
                        src={img.original}
                        alt={response.name}
                        width={292}
                        height={312}
                    />
                    </li>
                ))}
            </ul>
            <p className={css.description}>{response.description}</p>
            <div className={css.wrapper}>
                <Tabs item={response} />
                <BookingForm/>
            </div>
        </div>
    )
}
export default TrucksCart;