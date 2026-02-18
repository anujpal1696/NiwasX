"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import EstimationCard from "@/components/estimation-card";
import ResultsDashboard from "@/components/results-dashboard";

interface EstimationData {
    plotLength: number;
    plotBreadth: number;
    floors: string;
    city: string;
    quality: string;
    area: number;
    totalCost: number;
    costPerSqFt: number;
    timeline: number;
    materials: any[];
    boqData: any[];
}

export default function Home() {
    const [estimationData, setEstimationData] = useState<EstimationData | null>(
        null,
    );
    const [loading, setLoading] = useState(false);

    const handleEstimate = async (formData: any) => {
        setLoading(true);

        try {
            const res = await fetch("https://niwas-backend.onrender.com/estimate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                alert("Backend error");
                setLoading(false);
                return;
            }

            setEstimationData({
                plotLength: formData.plotLength,
                plotBreadth: formData.plotBreadth,
                floors: formData.floors,
                city: formData.city,
                quality: formData.quality,
                area: data.builtupArea,
                totalCost: data.totalCost,
                costPerSqFt: data.costPerSqft,
                timeline: data.timeline,
                materials: data.materials,
                boqData: data.boq,
            });

            localStorage.setItem(
                "projectContext",
                JSON.stringify({
                    plotLength: formData.plotLength,
                    plotBreadth: formData.plotBreadth,
                    floors: formData.floors,
                    city: formData.city,
                    quality: formData.quality,
                }),
            );
        } catch (err) {
            console.log(err);
            alert("Backend not running");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <HeroSection />
            <div className="max-w-7xl mx-auto px-4 py-12">
                <EstimationCard onEstimate={handleEstimate} loading={loading} />
                {estimationData && <ResultsDashboard data={estimationData} />}
            </div>
        </main>
    );
}
