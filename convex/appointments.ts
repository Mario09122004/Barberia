import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// BARBER FUNCTIONS
export const getBarbers = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("barbers").collect();
    },
});

export const seedBarbers = mutation({
    args: {},
    handler: async (ctx) => {
        const existing = await ctx.db.query("barbers").collect();
        if (existing.length > 0) return;

        await ctx.db.insert("barbers", {
            name: "Mario Rossi",
            specialty: ["Corte Clásico", "Afeitado"],
            imageUrl: "/barbers/mario.jpg",
        });
        await ctx.db.insert("barbers", {
            name: "Luigi Verdi",
            specialty: ["Degradado", "Barba"],
            imageUrl: "/barbers/luigi.jpg",
        });
    },
});

// APPOINTMENT FUNCTIONS
export const createAppointment = mutation({
    args: {
        customerName: v.string(),
        customerEmail: v.optional(v.string()),
        customerPhone: v.optional(v.string()),
        date: v.number(),
        service: v.string(),
        barberId: v.id("barbers"),
        totalPrice: v.number(),
    },
    handler: async (ctx, args) => {
        const appointmentId = await ctx.db.insert("appointments", {
            ...args,
            status: "pending",
            depositPaid: 0,
        });
        return appointmentId;
    },
});

export const confirmPayment = mutation({
    args: { appointmentId: v.id("appointments"), amount: v.number() },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.appointmentId, {
            status: "paid",
            depositPaid: args.amount,
        });
    },
});

export const getDailyAppointments = query({
    args: { dateStart: v.number(), dateEnd: v.number() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("appointments")
            .filter((q) =>
                q.and(
                    q.gte(q.field("date"), args.dateStart),
                    q.lt(q.field("date"), args.dateEnd)
                )
            )
            .collect();
    },
});
export const getBarberAvailability = query({
    args: { barberId: v.id("barbers"), dateStart: v.number(), dateEnd: v.number() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("appointments")
            .filter((q) =>
                q.and(
                    q.eq(q.field("barberId"), args.barberId),
                    q.gte(q.field("date"), args.dateStart),
                    q.lt(q.field("date"), args.dateEnd)
                )
            )
            .collect();
    },
});
