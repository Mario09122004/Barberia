"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scissors, Users, Image, LayoutDashboard, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SignOutButton, useUser } from "@clerk/nextjs";
import { useState } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { user } = useUser();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const routes = [
        { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/barbers", label: "Barberos", icon: Users },
        { href: "/admin/services", label: "Servicios", icon: Scissors },
        { href: "/admin/carousel", label: "Carrusel", icon: Image },
    ];

    const Sidebar = () => (
        <div className="flex flex-col h-full bg-slate-900 text-white">
            <div className="p-6 border-b border-slate-800">
                <h2 className="text-xl font-bold font-serif tracking-wider">BARBERIA MOTOCIERRA</h2>
                <p className="text-xs text-slate-400">Panel de Administración</p>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {routes.map((route) => {
                    const isActive = pathname === route.href;
                    return (
                        <Link
                            key={route.href}
                            href={route.href}
                            onClick={() => setIsMobileOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive
                                ? "bg-[var(--barber-red)] text-white font-medium"
                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`}
                        >
                            <route.icon className="w-5 h-5" />
                            {route.label}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 mb-4 px-4">
                    <div className="w-8 h-8 rounded-full bg-[var(--barber-blue)] flex items-center justify-center font-bold">
                        {user?.firstName?.[0] || "A"}
                    </div>
                    <div>
                        <p className="text-sm font-medium">{user?.firstName}</p>
                        <p className="text-xs text-slate-500">Admin</p>
                    </div>
                </div>
                <SignOutButton>
                    <Button variant="outline" className="w-full justify-start text-black border-slate-700 bg-slate-100 hover:bg-white">
                        Cerrar Sesión
                    </Button>
                </SignOutButton>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-64 fixed h-full z-10">
                <Sidebar />
            </aside>

            {/* Mobile Sidebar */}
            <div className="md:hidden fixed top-0 w-full z-20 bg-slate-900 text-white p-4 flex justify-between items-center shadow-md">
                <span className="font-bold">Barberia Motocierra Admin</span>
                <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                            <Menu className="w-6 h-6" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 border-r-slate-800 bg-slate-900 w-64 text-white">
                        <Sidebar />
                    </SheetContent>
                </Sheet>
            </div>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 overflow-y-auto h-screen">
                {children}
            </main>
        </div>
    );
}
