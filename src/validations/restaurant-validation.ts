import z, { ZodType } from "zod"

export class RestaurantValidation {
    static readonly CREATE: ZodType = z.object({
        name: z.string().min(1, "Name cannot be empty"),
        description: z.string().optional(),
        isOpen: z.boolean().optional(),
    })

    static readonly UPDATE_NAME: ZodType = z.object({
        name: z.string().min(1, "Name cannot be empty"),
    })

    static readonly UPDATE_DESCRIPTION: ZodType = z.object({
        description: z.string().min(1, "Description cannot be empty"),
    })

    static readonly UPDATE_STATUS: ZodType = z.object({
        isOpen: z.boolean(),
    })
}
