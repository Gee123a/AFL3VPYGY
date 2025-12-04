import z, { ZodType } from "zod"

export class OrderValidation {
    static readonly CREATE: ZodType = z.object({
        customerId: z.number().int().positive(),
        restaurantId: z.number().int().positive(),
        itemCount: z.number().int().positive(),
    })
}
