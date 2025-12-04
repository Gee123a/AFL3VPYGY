import { Request, Response, NextFunction } from "express"
import {
    CreateCustomerRequest,
    UpdateCustomerNameRequest,
    UpdateCustomerPhoneRequest,
    CustomerResponse,
} from "../models/userModel"
import { CustomerService } from "../services/customer-service"

export class CustomerController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request: CreateCustomerRequest = req.body

            const response: CustomerResponse = await CustomerService.create(request)

            res.status(201).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id)

            const response: CustomerResponse = await CustomerService.getById(id)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const response: CustomerResponse[] = await CustomerService.getAll()

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async updateName(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id)
            const request: UpdateCustomerNameRequest = req.body

            const response: CustomerResponse = await CustomerService.updateName(id, request)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async updatePhone(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id)
            const request: UpdateCustomerPhoneRequest = req.body

            const response: CustomerResponse = await CustomerService.updatePhone(id, request)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id)

            const response: CustomerResponse = await CustomerService.delete(id)

            res.status(200).json({
                data: response,
                message: "Customer deleted successfully",
            })
        } catch (error) {
            next(error)
        }
    }
}
