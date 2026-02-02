"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MockPayment } from "./MockPayment";
import { Id } from "@/convex/_generated/dataModel";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Scissors, User, Calendar as CalendarIcon, CreditCard, CheckCircle, Clock } from "lucide-react";

function TimeSlotPicker({ date, barberId, onSelectTime, selectedDate }: { date: Date, barberId: Id<"barbers">, onSelectTime: (d: Date) => void, selectedDate: Date | undefined }) {
    // 8 AM to 8 PM means last slot is 7 PM (19:00) assuming 1 hour duration
    const timeSlots = Array.from({ length: 12 }, (_, i) => i + 8); // 8, 9, ..., 19

    // Calculate start and end of the selected day for query
    const startOfDay = new Date(date).setHours(0, 0, 0, 0);
    const endOfDay = new Date(date).setHours(23, 59, 59, 999);

    const existingAppointments = useQuery(api.appointments.getBarberAvailability, {
        barberId,
        dateStart: startOfDay,
        dateEnd: endOfDay
    });

    if (existingAppointments === undefined) return <div className="text-sm text-center py-2">Cargando horarios...</div>;

    const isSlotTaken = (hour: number) => {
        return existingAppointments.some(app => {
            const appDate = new Date(app.date);
            return appDate.getHours() === hour;
        });
    };

    return (
        <div className="w-full">
            <h4 className="font-semibold mb-3 flex items-center gap-2"><Clock className="w-4 h-4" /> Horarios Disponibles</h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {timeSlots.map(hour => {
                    const isTaken = isSlotTaken(hour);
                    const isSelected = selectedDate && selectedDate.getHours() === hour;

                    return (
                        <Button
                            key={hour}
                            variant={isSelected ? "default" : "outline"}
                            className={`text-sm ${isTaken ? "opacity-50 cursor-not-allowed bg-slate-100" : ""}`}
                            disabled={isTaken}
                            onClick={() => {
                                const newDate = new Date(date);
                                newDate.setHours(hour, 0, 0, 0);
                                onSelectTime(newDate);
                            }}
                        >
                            {hour}:00
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}

export default function BookingWizard() {
    const [step, setStep] = useState(1);
    const barbers = useQuery(api.appointments.getBarbers);
    const createAppointment = useMutation(api.appointments.createAppointment);
    const confirmPayment = useMutation(api.appointments.confirmPayment);

    const [formData, setFormData] = useState({
        barberId: "",
        service: "",
        date: undefined as Date | undefined,
        customerName: "",
        customerEmail: "",
        customerPhone: "",
    });
    const [appointmentId, setAppointmentId] = useState<Id<"appointments"> | null>(null);

    const servicesData = useQuery(api.admin.getServices);
    const services = servicesData || [];

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const handleBook = async () => {
        if (!formData.date || !formData.barberId || !formData.service) return;

        const selectedService = services.find(s => s.name === formData.service);
        if (!selectedService) return;

        try {
            const id = await createAppointment({
                customerName: formData.customerName,
                customerEmail: formData.customerEmail,
                customerPhone: formData.customerPhone,
                date: formData.date.getTime(),
                service: formData.service,
                barberId: formData.barberId as Id<"barbers">,
                totalPrice: selectedService.price,
            });
            setAppointmentId(id);
            handleNext();
        } catch (error) {
            console.error("Error booking:", error);
        }
    };

    const handlePaymentSuccess = async () => {
        if (!appointmentId) return;
        const selectedService = services.find(s => s.name === formData.service);
        if (!selectedService) return;

        await confirmPayment({
            appointmentId,
            amount: selectedService.price / 2, // 50% deposit
        });
        handleNext();
    };

    if (!barbers || !servicesData) return <div className="p-10 text-center">Cargando...</div>;

    return (
        <div className="w-full max-w-2xl mx-auto p-4">
            {/* Progress Dots */}
            <div className="flex justify-center mb-8 gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={`h-2 w-2 rounded-full ${step >= i ? "bg-primary" : "bg-muted"}`} />
                ))}
            </div>

            <Card className="min-h-[400px]">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        {step === 1 && <><Scissors className="w-5 h-5" /> Selecciona Servicio y Barbero</>}
                        {step === 2 && <><CalendarIcon className="w-5 h-5" /> Elige Fecha</>}
                        {step === 3 && <><User className="w-5 h-5" /> Tus Datos</>}
                        {step === 4 && <><CreditCard className="w-5 h-5" /> Anticipo</>}
                        {step === 5 && <><CheckCircle className="w-5 h-5 text-green-500" /> Confirmado</>}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {step === 1 && (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Servicio</Label>
                                <Select onValueChange={(v) => setFormData({ ...formData, service: v })} value={formData.service}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona un servicio" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {services.map((s) => (
                                            <SelectItem key={s.name} value={s.name}>{s.name} - ${s.price}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Barbero</Label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {barbers.map((barber) => (
                                        <div
                                            key={barber._id}
                                            className={`p-4 border rounded-lg cursor-pointer transition-colors ${formData.barberId === barber._id ? "border-primary bg-primary/5" : "hover:border-primary/50"
                                                }`}
                                            onClick={() => setFormData({ ...formData, barberId: barber._id })}
                                        >
                                            <div className="font-semibold">{barber.name}</div>
                                            <div className="text-sm text-muted-foreground">{barber.specialty.join(", ")}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end mt-6">
                                <Button onClick={handleNext} disabled={!formData.service || !formData.barberId}>Siguiente</Button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="flex flex-col items-center space-y-4">
                            <Calendar
                                mode="single"
                                selected={formData.date}
                                onSelect={(d) => {
                                    // Reset time when date changes
                                    if (d) d.setHours(0, 0, 0, 0);
                                    setFormData({ ...formData, date: d });
                                }}
                                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                className="rounded-md border"
                                locale={es}
                            />

                            {formData.date && formData.barberId && (
                                <TimeSlotPicker
                                    date={formData.date}
                                    barberId={formData.barberId as Id<"barbers">}
                                    onSelectTime={(dateWithTime) => setFormData({ ...formData, date: dateWithTime })}
                                    selectedDate={formData.date}
                                />
                            )}

                            <div className="flex justify-between w-full mt-6">
                                <Button variant="outline" onClick={handleBack}>Atrás</Button>
                                <Button onClick={handleNext} disabled={!formData.date || formData.date.getHours() === 0}>Siguiente</Button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Nombre Completo</Label>
                                <Input
                                    value={formData.customerName}
                                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                                    placeholder="Juan Pérez"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Email (Opcional)</Label>
                                <Input
                                    type="email"
                                    value={formData.customerEmail}
                                    onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                                    placeholder="juan@ejemplo.com"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Teléfono</Label>
                                <Input
                                    type="tel"
                                    value={formData.customerPhone}
                                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                                    placeholder="55-1234-5678"
                                />
                            </div>

                            <div className="flex justify-between mt-6">
                                <Button variant="outline" onClick={handleBack}>Atrás</Button>
                                <Button onClick={handleBook} disabled={!formData.customerName || !formData.customerPhone}>
                                    Ir a Pagar
                                </Button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <MockPayment
                            amount={services.find(s => s.name === formData.service)?.price! / 2}
                            onSuccess={handlePaymentSuccess}
                        />
                    )}

                    {step === 5 && (
                        <div className="text-center space-y-6 py-8">
                            <h2 className="text-3xl font-serif text-primary">¡Gracias por tu reserva!</h2>
                            <div className="space-y-2 text-muted-foreground">
                                <p>Te esperamos el {formData.date ? format(formData.date, "PPP", { locale: es }) : ""}.</p>
                                <p>Tu barbero será un profesional excelente.</p>
                            </div>
                            <Button onClick={() => window.location.reload()} variant="outline">Reservar otra cita</Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
