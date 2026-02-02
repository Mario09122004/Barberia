"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle } from "lucide-react";

interface MockPaymentProps {
    amount: number;
    onSuccess: () => void;
}

export function MockPayment({ amount, onSuccess }: MockPaymentProps) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePay = async () => {
        setLoading(true);
        // Simular retraso de red
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setLoading(false);
        setSuccess(true);
        // Esperar un momento para mostrar el éxito antes de continuar
        setTimeout(() => {
            onSuccess();
        }, 1500);
    };

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center py-10 space-y-4 text-center animate-in fade-in">
                <CheckCircle className="w-16 h-16 text-green-500" />
                <h3 className="text-2xl font-bold text-primary">¡Pago Exitoso!</h3>
                <p className="text-muted-foreground">Su depósito de ${amount} ha sido procesado.</p>
            </div>
        );
    }

    return (
        <Card className="w-full max-w-md mx-auto border-2 border-primary/20">
            <CardHeader>
                <CardTitle>Simulación de Pago</CardTitle>
                <CardDescription>
                    Depósito requerido del 50% para confirmar.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-4 rounded-lg bg-muted/50 flex justify-between items-center">
                    <span className="font-semibold">Total a Pagar (50%)</span>
                    <span className="text-xl font-bold text-primary">${amount}</span>
                </div>

                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <label className="text-sm font-medium">Nombre en la tarjeta</label>
                        <input
                            disabled
                            value="Card Holder"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm opacity-50 cursor-not-allowed"
                        />
                    </div>
                    <div className="grid gap-2">
                        <label className="text-sm font-medium">Número de tarjeta (Simulado)</label>
                        <input
                            disabled
                            value="**** **** **** 4242"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm opacity-50 cursor-not-allowed"
                        />
                    </div>
                </div>

                <Button
                    className="w-full text-lg"
                    size="lg"
                    onClick={handlePay}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Procesando...
                        </>
                    ) : (
                        `Pagar $${amount}`
                    )}
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                    Esto es una simulación. No se realizará ningún cargo real.
                </p>
            </CardContent>
        </Card>
    );
}
