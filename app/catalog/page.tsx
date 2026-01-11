import TruckList from "@/components/TruckList/TruckList";
import { fetchCamp } from "@/lib/api"

const Trucks = async () => {
    const response = await fetchCamp();
    return (
        <section>
            {response?.items?.length > 0 && <TruckList trucks={response.items}/>}
        </section>
    )
}
export default Trucks;