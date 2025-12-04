import z, { ZodType } from "zod"

export class CustomerValidation {
    static readonly CREATE: ZodType = z.object({
        name: z.string().min(1, "Name cannot be empty"),
        phoneNumber: z.string().min(1, "Phone number cannot be empty"),
    })

    static readonly UPDATE_NAME: ZodType = z.object({
        name: z.string().min(1, "Name cannot be empty"),
    })

    static readonly UPDATE_PHONE: ZodType = z.object({
        phoneNumber: z.string().min(1, "Phone number cannot be empty"),
    })
}
