import { Trucks } from '@/types/trucks';
import TruckItem from '../TruckItem/TruckItem';
import css from "./TruckList.module.css"


type Props = {
    trucks: Trucks[];
};
const TruckList = ({ trucks }: Props) => {
    return (
        <ul className={css.list}>
            {trucks.map((truck) => (
                <TruckItem key={truck.id} item={truck} />
            ))}
        </ul>
    )
}
export default TruckList;