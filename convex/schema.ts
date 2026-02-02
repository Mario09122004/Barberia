import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  barbers: defineTable({
    name: v.string(),
    specialty: v.array(v.string()),
    imageUrl: v.optional(v.string()),
  }),
  appointments: defineTable({
    customerName: v.string(),
    customerEmail: v.optional(v.string()),
    customerPhone: v.optional(v.string()),
    date: v.number(), // Unix timestamp
    service: v.string(),
    barberId: v.id("barbers"),
    status: v.union(v.literal("pending"), v.literal("paid"), v.literal("cancelled")),
    totalPrice: v.number(),
    depositPaid: v.number(),
  }),
  services: defineTable({
    name: v.string(),
    price: v.number(),
    description: v.optional(v.string()),
    duration: v.optional(v.number()),
  }),
  carousel: defineTable({
    title: v.optional(v.string()),
    imageUrl: v.string(),
    active: v.boolean(),
  }),
});
