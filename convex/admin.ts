import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// --- Barbers ---
export const getBarbers = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("barbers").collect();
    },
});

export const createBarber = mutation({
    args: { name: v.string(), specialty: v.array(v.string()), imageUrl: v.optional(v.string()) },
    handler: async (ctx, args) => {
        await ctx.db.insert("barbers", args);
    },
});

export const updateBarber = mutation({
    args: { id: v.id("barbers"), name: v.string(), specialty: v.array(v.string()), imageUrl: v.optional(v.string()) },
    handler: async (ctx, args) => {
        const { id, ...data } = args;
        await ctx.db.patch(id, data);
    },
});

export const deleteBarber = mutation({
    args: { id: v.id("barbers") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});

// --- Services ---
export const getServices = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("services").collect();
    },
});

export const createService = mutation({
    args: { name: v.string(), price: v.number(), description: v.optional(v.string()) },
    handler: async (ctx, args) => {
        await ctx.db.insert("services", args);
    },
});

export const updateService = mutation({
    args: { id: v.id("services"), name: v.string(), price: v.number(), description: v.optional(v.string()) },
    handler: async (ctx, args) => {
        const { id, ...data } = args;
        await ctx.db.patch(id, data);
    },
});

export const deleteService = mutation({
    args: { id: v.id("services") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});

// --- Carousel ---
export const getCarouselImages = query({
    args: { activeOnly: v.optional(v.boolean()) },
    handler: async (ctx, args) => {
        const query = ctx.db.query("carousel");
        if (args.activeOnly) {
            return await query.filter((q) => q.eq(q.field("active"), true)).collect();
        }
        return await query.collect();
    },
});

export const createCarouselImage = mutation({
    args: { imageUrl: v.string(), title: v.optional(v.string()), active: v.boolean() },
    handler: async (ctx, args) => {
        await ctx.db.insert("carousel", args);
    },
});

export const updateCarouselImage = mutation({
    args: { id: v.id("carousel"), imageUrl: v.string(), title: v.optional(v.string()), active: v.boolean() },
    handler: async (ctx, args) => {
        const { id, ...data } = args;
        await ctx.db.patch(id, data);
    },
});

export const deleteCarouselImage = mutation({
    args: { id: v.id("carousel") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});
