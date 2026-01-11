import { Trucks } from "@/types/trucks";
import css from "./Features.module.css"
import Image from "next/image";

type Props = {
    item: Trucks;
};


export default function Features({ item }: Props) {
    const features = [
        { key: "AC", label: "AC", value: item.AC, icon: "/ac.svg" },
        { key: "bathroom", label: "Bathroom", value: item.bathroom, icon: "/bathroom.svg" },
        { key: "kitchen", label: "Kitchen", value: item.kitchen, icon: "/kitchen.svg" },
        { key: "TV", label: "TV", value: item.TV, icon: "/tv.svg" },
        { key: "radio", label: "Radio", value: item.radio, icon: "/radio.svg" },
        { key: "refrigerator", label: "Refrigerator", value: item.refrigerator, icon: "/Refrigerator.svg" },
        { key: "microwave", label: "Microwave", value: item.microwave, icon: "/microwave.svg" },
        { key: "gas", label: "Gas", value: item.gas, icon: "/gas.svg" },
        { key: "water", label: "Water", value: item.water, icon: "/water.svg" },
    ];
    return (
        <div className={css.featuresWrap}>
            <ul className={css.categoriList}>
                {features.filter(f => f.value).map(f => (
                    <li key={f.key}>
                        <Image
                        src={f.icon}
                        width={20}
                        height={20}
                        alt={f.label}
                        />
                        <span>{f.label}</span>
                    </li>
                    ))}
            </ul>
            <div className={css.optionWrap}>
                <h3>Vehicle details</h3>
                <div className={css.divider}></div>
                <div className={css.option}>
                    <p>Form <span>{item.form}</span></p>
                    <p>Length <span>{item.length}</span></p>
                    <p>Width <span>{item.width}</span></p>
                    <p>Height <span>{item.height}</span></p>
                    <p>Tank <span>{item.tank}</span></p>
                    <p>Consumption <span>{item.consumption}</span></p>
                </div>
            </div>
        </div>
    );
}