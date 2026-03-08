import { z } from "zod";

const BaseSchema = {
    name: z.string().min(1, "Name is required"),
    address: z.string().min(1, "Address is required"),
    latitude: z.coerce.number(),
    longitude: z.coerce.number()
};

export const addSchoolSchema = z.object({
    name: BaseSchema.name,
    address: BaseSchema.address,
    latitude: BaseSchema.latitude,
    longitude: BaseSchema.longitude
});

export const listSchoolSchema = z.object({
    latitude: BaseSchema.latitude,
    longitude: BaseSchema.longitude
});