"use client";

import BookingWizard from "@/components/booking/BookingWizard";
import { Scissors, Clock, MapPin, Phone, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignInButton, UserButton, useUser, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";
import HomeCarousel from "@/components/HomeCarousel";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

function ServicesList() {
  const services = useQuery(api.admin.getServices);
  if (!services) return <div className="text-center">Cargando servicios...</div>;

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
      {services.map((s) => (
        <div key={s._id} className="bg-white p-6 shadow-md border-t-4 border-[var(--barber-blue)] hover:-translate-y-1 transition-transform">
          <h4 className="font-serif text-xl font-bold text-[var(--barber-blue)] mb-2">{s.name}</h4>
          <p className="text-[var(--barber-red)] font-bold text-lg mb-2">${s.price}</p>
          <p className="text-slate-600 text-sm">{s.description}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const { isSignedIn } = useUser();

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-serif">
      {/* Navigation */}
      <nav className="bg-[var(--barber-blue)] text-white sticky top-0 z-50 shadow-lg border-b-4 border-[var(--barber-red)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-full border-2 border-[var(--barber-red)]">
              <Scissors className="w-6 h-6 text-[var(--barber-red)]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-wider uppercase">Barberia Motocierra</h1>
              <p className="text-xs tracking-widest opacity-80 uppercase">Barbería Clásica</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-6 text-sm tracking-wide font-sans">
              <a href="#services" className="hover:text-[var(--barber-red)] transition-colors">SERVICIOS</a>
              <a href="#about" className="hover:text-[var(--barber-red)] transition-colors">NOSOTROS</a>
            </div>

            <div className="flex items-center gap-4">
              {/* Clerk Auth Integration */}
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="secondary" className="font-sans font-bold bg-[var(--barber-red)] text-white hover:bg-red-700 border-none">
                    INICIAR SESIÓN
                  </Button>
                </SignInButton>
              </SignedOut>

              <SignedIn>
                <Link href="/admin/dashboard">
                  <Button variant="ghost" className="text-white hover:text-[var(--barber-red)] hover:bg-white/10">Dashboard</Button>
                </Link>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
            </div>
          </div>
        </div>
      </nav>

      <HomeCarousel scrollToBooking={scrollToBooking} />

      {/* Features Bar */}
      <div className="bg-[var(--barber-red)] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-sans">
          <div className="flex items-center justify-center gap-3">
            <ShieldCheck className="w-8 h-8" />
            <div className="text-left">
              <p className="font-bold uppercase">Profesionales</p>
              <p className="text-sm opacity-90">Certificados y con experiencia</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Star className="w-8 h-8" />
            <div className="text-left">
              <p className="font-bold uppercase">Calidad Premium</p>
              <p className="text-sm opacity-90">Productos de alta gama</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Clock className="w-8 h-8" />
            <div className="text-left">
              <p className="font-bold uppercase">Puntualidad</p>
              <p className="text-sm opacity-90">Respetamos tu tiempo</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-16 space-y-24">

        {/* Services Section */}
        <section id="services">
          <div className="text-center mb-16">
            <h3 className="text-[var(--barber-blue)] text-4xl font-bold mb-4">Nuestros Servicios</h3>
            <div className="w-24 h-1 bg-[var(--barber-red)] mx-auto" />
          </div>

          <ServicesList />
        </section>

        {/* Booking Section */}
        <section id="booking" className="scroll-mt-24">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 bg-slate-900 text-white p-10 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-[var(--barber-red)] rounded-full translate-x-1/2 -translate-y-1/2 opacity-20 blur-3xl" />
                <h3 className="text-3xl font-bold mb-6 relative z-10">Reserva tu Momento</h3>
                <p className="text-slate-300 mb-8 relative z-10 font-sans">
                  Selecciona el servicio, tu barbero de confianza y el horario que mejor te convenga.
                </p>
                <ul className="space-y-4 font-sans text-sm relative z-10">
                  <li className="flex items-center gap-3">
                    <Clock className="text-[var(--barber-red)]" /> 15-45 minutos por servicio
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="text-[var(--barber-red)]" /> Av. Principal 123, Centro
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="text-[var(--barber-red)]" /> (55) 1234 - 5678
                  </li>
                </ul>
              </div>
              <div className="md:col-span-3 p-6 md:p-10 bg-slate-50">
                <BookingWizard />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 text-center text-sm font-sans border-t sm:text-left">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <h5 className="text-white font-serif font-bold text-lg mb-4">BARBERIA MOTOCIERRA</h5>
            <p>Barbería clásica para el hombre moderno.</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Horarios</h5>
            <p>Lun - Vie: 9:00 - 20:00</p>
            <p>Sáb: 9:00 - 18:00</p>
            <p>Dom: Cerrado</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Contacto</h5>
            <p>citas@donmario.com</p>
            <p>(55) 1234 - 5678</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Legal</h5>
            <p>Términos y Condiciones</p>
            <p>Política de Privacidad</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-800 text-center">
          <p>© 2024 Barbería Motocierra. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
