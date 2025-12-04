import { Request, Response, NextFunction } from "express"
import {
    CreateRestaurantRequest,
    UpdateRestaurantNameRequest,
    UpdateRestaurantDescriptionRequest,
    UpdateRestaurantStatusRequest,
    RestaurantResponse,
} from "../models/userModel"
import { RestaurantService } from "../services/restaurant-service"

export class RestaurantController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request: CreateRestaurantRequest = req.body

            const response: RestaurantResponse = await RestaurantService.create(request)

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

            const response: RestaurantResponse = await RestaurantService.getById(id)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const response: RestaurantResponse[] = await RestaurantService.getAll()

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getByStatus(req: Request, res: Response, next: NextFunction) {
        try {
            const isOpen = req.query.isOpen === "true"

            const response: RestaurantResponse[] = await RestaurantService.getByStatus(isOpen)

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
            const request: UpdateRestaurantNameRequest = req.body

            const response: RestaurantResponse = await RestaurantService.updateName(id, request)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async updateDescription(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id)
            const request: UpdateRestaurantDescriptionRequest = req.body

            const response: RestaurantResponse = await RestaurantService.updateDescription(
                id,
                request
            )

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async updateStatus(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id)
            const request: UpdateRestaurantStatusRequest = req.body

            const response: RestaurantResponse = await RestaurantService.updateStatus(id, request)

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

            const response: RestaurantResponse = await RestaurantService.delete(id)

            res.status(200).json({
                data: response,
                message: "Restaurant deleted successfully",
            })
        } catch (error) {
            next(error)
        }
    }
}
