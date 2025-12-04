import { prismaClient } from "../utils/database-util"
import { CreateOrderRequest, OrderResponse } from "../models/userModel"
import { ResponseError } from "../error/responseError"
import { OrderValidation } from "../validations/order-validation"
import { Validation } from "../validations/validation"

export class OrderService {
    
    private static calculateETA(itemCount: number, orderedAt: Date): Date {
        const preparationTime = itemCount * 10 // 10 minutes per item
        const deliveryTime = 10 // 10 minutes for delivery
        const totalMinutes = preparationTime + deliveryTime

        const eta = new Date(orderedAt)
        eta.setMinutes(eta.getMinutes() + totalMinutes)

        return eta
    }

    static async create(request: CreateOrderRequest): Promise<OrderResponse> {
        const createRequest = Validation.validate(OrderValidation.CREATE, request)

        
        const customer = await prismaClient.customer.findUnique({
            where: { id: createRequest.customerId },
        })

        if (!customer) {
            throw new ResponseError(404, "Customer not found")
        }

        
        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id: createRequest.restaurantId },
        })

        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        const orderedAt = new Date()
        const estimatedArrivalTime = this.calculateETA(createRequest.itemCount, orderedAt)

        const order = await prismaClient.order.create({
            data: {
                customerId: createRequest.customerId,
                restaurantId: createRequest.restaurantId,
                itemCount: createRequest.itemCount,
                orderedAt,
                estimatedArrivalTime,
            },
            include: {
                customer: true,
                restaurant: true,
            },
        })

        return {
            id: order.id,
            customerId: order.customerId,
            restaurantId: order.restaurantId,
            itemCount: order.itemCount,
            orderedAt: order.orderedAt,
            estimatedArrivalTime: order.estimatedArrivalTime,
            customer: {
                id: order.customer.id,
                name: order.customer.name,
                phoneNumber: order.customer.phoneNumber,
            },
            restaurant: {
                id: order.restaurant.id,
                name: order.restaurant.name,
                description: order.restaurant.description ?? undefined,
                isOpen: order.restaurant.isOpen,
            },
        }
    }

    static async getAll(): Promise<OrderResponse[]> {
        const orders = await prismaClient.order.findMany({
            include: {
                customer: true,
                restaurant: true,
            },
        })

        return orders.map((order) => ({
            id: order.id,
            customerId: order.customerId,
            restaurantId: order.restaurantId,
            itemCount: order.itemCount,
            orderedAt: order.orderedAt,
            estimatedArrivalTime: order.estimatedArrivalTime,
            customer: {
                id: order.customer.id,
                name: order.customer.name,
                phoneNumber: order.customer.phoneNumber,
            },
            restaurant: {
                id: order.restaurant.id,
                name: order.restaurant.name,
                description: order.restaurant.description ?? undefined,
                isOpen: order.restaurant.isOpen,
            },
        }))
    }

    static async getByCustomer(customerId: number): Promise<OrderResponse[]> {
        const customer = await prismaClient.customer.findUnique({
            where: { id: customerId },
        })

        if (!customer) {
            throw new ResponseError(404, "Customer not found")
        }

        const orders = await prismaClient.order.findMany({
            where: { customerId },
            include: {
                customer: true,
                restaurant: true,
            },
        })

        return orders.map((order) => ({
            id: order.id,
            customerId: order.customerId,
            restaurantId: order.restaurantId,
            itemCount: order.itemCount,
            orderedAt: order.orderedAt,
            estimatedArrivalTime: order.estimatedArrivalTime,
            customer: {
                id: order.customer.id,
                name: order.customer.name,
                phoneNumber: order.customer.phoneNumber,
            },
            restaurant: {
                id: order.restaurant.id,
                name: order.restaurant.name,
                description: order.restaurant.description ?? undefined,
                isOpen: order.restaurant.isOpen,
            },
        }))
    }

    static async getByRestaurant(restaurantId: number): Promise<OrderResponse[]> {
        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id: restaurantId },
        })

        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        const orders = await prismaClient.order.findMany({
            where: { restaurantId },
            include: {
                customer: true,
                restaurant: true,
            },
        })

        return orders.map((order) => ({
            id: order.id,
            customerId: order.customerId,
            restaurantId: order.restaurantId,
            itemCount: order.itemCount,
            orderedAt: order.orderedAt,
            estimatedArrivalTime: order.estimatedArrivalTime,
            customer: {
                id: order.customer.id,
                name: order.customer.name,
                phoneNumber: order.customer.phoneNumber,
            },
            restaurant: {
                id: order.restaurant.id,
                name: order.restaurant.name,
                description: order.restaurant.description ?? undefined,
                isOpen: order.restaurant.isOpen,
            },
        }))
    }
}
