"use client";

import { useState, useEffect } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";

export default function HomeCarousel({ scrollToBooking }: { scrollToBooking: () => void }) {
    const images = useQuery(api.admin.getCarouselImages, { activeOnly: true });
    const [current, setCurrent] = useState(0);

    // Auto-advance
    useEffect(() => {
        if (!images || images.length === 0) return;
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [images]);

    // Default static hero if no images are active
    if (images === undefined) return <div className="h-[600px] bg-slate-900 animate-pulse" />;

    if (images.length === 0) {
        return (
            <header className="relative bg-[var(--barber-blue)] text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center" />
                <div className="relative max-w-7xl mx-auto px-4 text-center">
                    <span className="inline-block py-1 px-3 border border-[var(--barber-red)] text-[var(--barber-red)] uppercase tracking-widest text-xs mb-6 font-sans bg-white/5 rounded">
                        Estilo & Tradición desde 2024
                    </span>
                    <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        El Arte del <br />
                        <span className="text-[var(--barber-red)]">Buen Corte</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto font-sans font-light">
                        Recuperamos la esencia de la barbería clásica con técnicas modernas.
                        Tu imagen es nuestra obra maestra.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 font-sans">
                        <Button size="lg" onClick={scrollToBooking} className="bg-[var(--barber-red)] hover:bg-red-700 text-white border-0 text-lg px-8 py-6 uppercase tracking-wider font-bold">
                            Agendar Cita Ahora
                        </Button>
                        <Button size="lg" variant="outline" className="border-white text-black hover:bg-white hover:text-[var(--barber-blue)] text-lg px-8 py-6 uppercase tracking-wider font-bold">
                            Ver Servicios
                        </Button>
                    </div>
                </div>
            </header>
        );
    }

    return (
        <header className="relative bg-[var(--barber-blue)] text-white h-[600px] md:h-[700px] overflow-hidden flex items-center justify-center">
            {/* Background Images */}
            {images.map((img, index) => (
                <div
                    key={img._id}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"}`}
                >
                    <div className="absolute inset-0 bg-black/50 z-10" /> {/* Overlay */}
                    <img src={img.imageUrl} alt={img.title || "Hero"} className="w-full h-full object-cover" />
                </div>
            ))}

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 text-center">
                <span className="inline-block py-1 px-3 border border-[var(--barber-red)] text-[var(--barber-red)] uppercase tracking-widest text-xs mb-6 font-sans bg-white/5 rounded backdrop-blur-sm">
                    {images[current].title || "Estilo & Tradición"}
                </span>
                <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
                    El Arte del <br />
                    <span className="text-[var(--barber-red)]">Buen Corte</span>
                </h2>
                <div className="flex flex-col sm:flex-row justify-center gap-4 font-sans mt-10">
                    <Button size="lg" onClick={scrollToBooking} className="bg-[var(--barber-red)] hover:bg-red-700 text-white border-0 text-lg px-8 py-6 uppercase tracking-wider font-bold shadow-xl">
                        Agendar Cita Ahora
                    </Button>
                </div>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-2">
                {images.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`w-3 h-3 rounded-full transition-all ${idx === current ? "bg-[var(--barber-red)] w-8" : "bg-white/50 hover:bg-white"}`}
                    />
                ))}
            </div>
        </header>
    );
}
