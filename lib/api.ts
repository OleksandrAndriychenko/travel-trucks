import { Trucks } from '@/types/trucks';
import axios from 'axios';

axios.defaults.baseURL = "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io";
// axios.defaults.baseURL = "https://travel-trucks-backend-gv9o.onrender.com";
export type TrucksListResponce = {
    "total": number;
    "items": Trucks[];
}

export const fetchCamp = async () => {
    const res = await axios.get<TrucksListResponce>("/campers");
    return res.data;
};

export const getSingleCamp = async (id: string) => {
    const res = await axios.get<Trucks>(`/campers/${id}`);
    return res.data;
};