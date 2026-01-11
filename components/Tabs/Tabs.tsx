"use client"
import { useState } from "react";
import { Trucks } from "@/types/trucks";
import Features from "../Features/Features";
import Reviews from "../Reviews/Reviews";
import css from "./Tabs.module.css"

type Props = {
    item: Trucks;
};

export default function Tabs({ item }: Props) {
    const [activeTab, setActiveTab] = useState<"features" | "reviews">("features");

    return (
        <div>
            <div className={css.tabs}>
                <button 
                className={activeTab === "features" ? css.active : ""}
                onClick={() => setActiveTab("features")}
                >
                Features
                </button>
                <button 
                className={activeTab === "reviews" ? css.active : ""}
                onClick={() => setActiveTab("reviews")}
                >
                Reviews
                </button>
            </div>
            <div className={css.tabContent}>
                {activeTab === "features" && <Features item={item} />}
                {activeTab === "reviews" && <Reviews reviews={item.reviews} />}
            </div>
        </div>
    );
}
