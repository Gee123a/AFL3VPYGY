import { prismaClient } from "../utils/database-util"
import {
    CreateRestaurantRequest,
    UpdateRestaurantNameRequest,
    UpdateRestaurantDescriptionRequest,
    UpdateRestaurantStatusRequest,
    RestaurantResponse,
} from "../models/userModel"
import { ResponseError } from "../error/responseError"
import { RestaurantValidation } from "../validations/restaurant-validation"
import { Validation } from "../validations/validation"

export class RestaurantService {
    static async create(request: CreateRestaurantRequest): Promise<RestaurantResponse> {
        const createRequest = Validation.validate(RestaurantValidation.CREATE, request)

        const restaurant = await prismaClient.restaurant.create({
            data: {
                name: createRequest.name,
                description: createRequest.description,
                isOpen: createRequest.isOpen ?? true,
            },
        })

        return {
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }
    }

    static async getById(id: number): Promise<RestaurantResponse> {
        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id },
        })

        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        return {
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }
    }

    static async getAll(): Promise<RestaurantResponse[]> {
        const restaurants = await prismaClient.restaurant.findMany()

        return restaurants.map((restaurant) => ({
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }))
    }

    static async getByStatus(isOpen: boolean): Promise<RestaurantResponse[]> {
        const restaurants = await prismaClient.restaurant.findMany({
            where: { isOpen },
        })

        return restaurants.map((restaurant) => ({
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }))
    }

    static async updateName(
        id: number,
        request: UpdateRestaurantNameRequest
    ): Promise<RestaurantResponse> {
        const updateRequest = Validation.validate(RestaurantValidation.UPDATE_NAME, request)

        const existingRestaurant = await prismaClient.restaurant.findUnique({
            where: { id },
        })

        if (!existingRestaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        const restaurant = await prismaClient.restaurant.update({
            where: { id },
            data: { name: updateRequest.name },
        })

        return {
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }
    }

    static async updateDescription(
        id: number,
        request: UpdateRestaurantDescriptionRequest
    ): Promise<RestaurantResponse> {
        const updateRequest = Validation.validate(
            RestaurantValidation.UPDATE_DESCRIPTION,
            request
        )

        const existingRestaurant = await prismaClient.restaurant.findUnique({
            where: { id },
        })

        if (!existingRestaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        const restaurant = await prismaClient.restaurant.update({
            where: { id },
            data: { description: updateRequest.description },
        })

        return {
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }
    }

    static async updateStatus(
        id: number,
        request: UpdateRestaurantStatusRequest
    ): Promise<RestaurantResponse> {
        const updateRequest = Validation.validate(RestaurantValidation.UPDATE_STATUS, request)

        const existingRestaurant = await prismaClient.restaurant.findUnique({
            where: { id },
        })

        if (!existingRestaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        const restaurant = await prismaClient.restaurant.update({
            where: { id },
            data: { isOpen: updateRequest.isOpen },
        })

        return {
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }
    }

    static async delete(id: number): Promise<RestaurantResponse> {
        const existingRestaurant = await prismaClient.restaurant.findUnique({
            where: { id },
        })

        if (!existingRestaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        const restaurant = await prismaClient.restaurant.delete({
            where: { id },
        })

        return {
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description ?? undefined,
            isOpen: restaurant.isOpen,
            createdAt: restaurant.createdAt,
            updatedAt: restaurant.updatedAt,
        }
    }
}
