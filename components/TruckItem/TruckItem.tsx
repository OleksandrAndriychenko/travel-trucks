import { Trucks } from '@/types/trucks';
import Image from "next/image";
import Link from 'next/link';
import css from "./TruckItem.module.css"

type Props = {
    item: Trucks;
};

const TruckItem = ({ item }: Props) => {
    return (
        <li key={item.id} className={css.listItem}>
            <Image
                src={item.gallery[0].thumb}
                alt={item.name}
                width={292}
                height={320}
                className={css.image}
            />
            <div className={css.wrap}>
                <div className={css.head}>
                    <p className={css.name}>{item.name}</p>
                    <div className={css.priceWrap}>
                        <p className={css.price}>€{item.price}</p>
                        <Image className={css.heart} src="/heart.svg" alt="heart" width={20} height={20}/>
                    </div>
                </div>
                <div className={css.ratingWrap}>
                    <Image className={css.star} src="/star.svg" alt="star" width={16} height={16} />
                    <p className={css.rating}>{item.rating}({item.reviews.length} Reviews)</p>
                    <p className={css.location}><Image src="/Location.svg" alt="star" width={16} height={16}/> {item.location}</p>
                </div>
                <p className={css.description}>{item.description}</p>
                <div>
                    <ul className={css.categoriList}>
                        <li><Image src="/Automatic.svg" alt="Automati" width={20} height={20} /> {item.transmission}</li>
                        <li><Image src="/Petrol.svg" alt="Petrol" width={20} height={20} /> {item.engine}</li>
                        {item.kitchen && <li><Image src="/Kitchen.svg" alt="Kitchen" width={20} height={20} /> Kitchen</li>}
                        {item.AC && <li><Image src="/ac.svg" alt="ac" width={20} height={20} /> AC</li>}
                    </ul>
                </div>
                <Link className={css.cartBtn} href={`/catalog/${item.id}`}>Show more</Link>
            </div>
        </li>
    );
}

export default TruckItem;