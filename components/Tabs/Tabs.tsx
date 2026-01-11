"use client"
import { useState } from "react";
import { Trucks } from "@/types/trucks";
import Features from "../Features/Features";
import Reviews from "../Reviews/Reviews";

type Props = {
    item: Trucks;
};

export default function Tabs({ item }: Props) {
    const [activeTab, setActiveTab] = useState<"features" | "reviews">("features");

    return (
        <div>
            <div className="tabs">
                <button 
                className={activeTab === "features" ? "active" : ""}
                onClick={() => setActiveTab("features")}
                >
                Features
                </button>
                <button 
                className={activeTab === "reviews" ? "active" : ""}
                onClick={() => setActiveTab("reviews")}
                >
                Reviews
                </button>
            </div>
            <div className="tabContent">
                {activeTab === "features" && <Features item={item} />}
                {activeTab === "reviews" && <Reviews reviews={item.reviews} />}
            </div>
        </div>
    );
}
