import express from "express"
import { CustomerController } from "../controllers/customer-controller"
import { RestaurantController } from "../controllers/restaurant-controller"
import { OrderController } from "../controllers/order-controller"

export const publicRouter = express.Router()


publicRouter.post("/customers", CustomerController.create)
publicRouter.get("/customers", CustomerController.getAll)
publicRouter.get("/customers/:id", CustomerController.getById)
publicRouter.patch("/customers/:id/name", CustomerController.updateName)
publicRouter.patch("/customers/:id/phone", CustomerController.updatePhone)
publicRouter.delete("/customers/:id", CustomerController.delete)


publicRouter.post("/restaurants", RestaurantController.create)
publicRouter.get("/restaurants", RestaurantController.getAll)
publicRouter.get("/restaurants/status", RestaurantController.getByStatus)
publicRouter.get("/restaurants/:id", RestaurantController.getById)
publicRouter.patch("/restaurants/:id/name", RestaurantController.updateName)
publicRouter.patch("/restaurants/:id/description", RestaurantController.updateDescription)
publicRouter.patch("/restaurants/:id/status", RestaurantController.updateStatus)
publicRouter.delete("/restaurants/:id", RestaurantController.delete)


publicRouter.post("/orders", OrderController.create)
publicRouter.get("/orders", OrderController.getAll)
publicRouter.get("/orders/customer/:customerId", OrderController.getByCustomer)
publicRouter.get("/orders/restaurant/:restaurantId", OrderController.getByRestaurant)
