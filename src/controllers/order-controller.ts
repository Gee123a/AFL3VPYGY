import { Request, Response, NextFunction } from "express"
import { CreateOrderRequest, OrderResponse } from "../models/userModel"
import { OrderService } from "../services/order-service"

export class OrderController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request: CreateOrderRequest = req.body

            const response: OrderResponse = await OrderService.create(request)

            res.status(201).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const response: OrderResponse[] = await OrderService.getAll()

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getByCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = Number(req.params.customerId)

            const response: OrderResponse[] = await OrderService.getByCustomer(customerId)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getByRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const restaurantId = Number(req.params.restaurantId)

            const response: OrderResponse[] = await OrderService.getByRestaurant(restaurantId)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }
}
