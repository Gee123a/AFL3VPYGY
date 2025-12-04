import { prismaClient } from "../utils/database-util"
import {
    CreateCustomerRequest,
    UpdateCustomerNameRequest,
    UpdateCustomerPhoneRequest,
    CustomerResponse,
} from "../models/userModel"
import { ResponseError } from "../error/responseError"
import { CustomerValidation } from "../validations/customer-validation"
import { Validation } from "../validations/validation"

export class CustomerService {
    static async create(request: CreateCustomerRequest): Promise<CustomerResponse> {
        const createRequest = Validation.validate(CustomerValidation.CREATE, request)

        const customer = await prismaClient.customer.create({
            data: createRequest,
        })

        return {
            id: customer.id,
            name: customer.name,
            phoneNumber: customer.phoneNumber,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        }
    }

    static async getById(id: number): Promise<CustomerResponse> {
        const customer = await prismaClient.customer.findUnique({
            where: { id },
        })

        if (!customer) {
            throw new ResponseError(404, "Customer not found")
        }

        return {
            id: customer.id,
            name: customer.name,
            phoneNumber: customer.phoneNumber,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        }
    }

    static async getAll(): Promise<CustomerResponse[]> {
        const customers = await prismaClient.customer.findMany()

        return customers.map((customer) => ({
            id: customer.id,
            name: customer.name,
            phoneNumber: customer.phoneNumber,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        }))
    }

    static async updateName(
        id: number,
        request: UpdateCustomerNameRequest
    ): Promise<CustomerResponse> {
        const updateRequest = Validation.validate(CustomerValidation.UPDATE_NAME, request)

        const existingCustomer = await prismaClient.customer.findUnique({
            where: { id },
        })

        if (!existingCustomer) {
            throw new ResponseError(404, "Customer not found")
        }

        const customer = await prismaClient.customer.update({
            where: { id },
            data: { name: updateRequest.name },
        })

        return {
            id: customer.id,
            name: customer.name,
            phoneNumber: customer.phoneNumber,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        }
    }

    static async updatePhone(
        id: number,
        request: UpdateCustomerPhoneRequest
    ): Promise<CustomerResponse> {
        const updateRequest = Validation.validate(CustomerValidation.UPDATE_PHONE, request)

        const existingCustomer = await prismaClient.customer.findUnique({
            where: { id },
        })

        if (!existingCustomer) {
            throw new ResponseError(404, "Customer not found")
        }

        const customer = await prismaClient.customer.update({
            where: { id },
            data: { phoneNumber: updateRequest.phoneNumber },
        })

        return {
            id: customer.id,
            name: customer.name,
            phoneNumber: customer.phoneNumber,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        }
    }

    static async delete(id: number): Promise<CustomerResponse> {
        const existingCustomer = await prismaClient.customer.findUnique({
            where: { id },
        })

        if (!existingCustomer) {
            throw new ResponseError(404, "Customer not found")
        }

        const customer = await prismaClient.customer.delete({
            where: { id },
        })

        return {
            id: customer.id,
            name: customer.name,
            phoneNumber: customer.phoneNumber,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        }
    }
}
