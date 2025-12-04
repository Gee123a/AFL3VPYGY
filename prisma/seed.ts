import "dotenv/config"
import { PrismaClient } from "../generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"

const connectionString = process.env.DATABASE_URL

const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({ adapter })

async function main() {
    console.log("Starting seed...")

    
    const customer1 = await prisma.customer.create({
        data: {
            name: "Nicholas Gerwin Mawardji",
            phoneNumber: "+62-111-222-333-444",
        },
    })

    const customer2 = await prisma.customer.create({
        data: {
            name: "Elifele Fredrik Manuel Jelifta",
            phoneNumber: "+62-222-333-444-555",
        },
    })

    const customer3 = await prisma.customer.create({
        data: {
            name: "BCLS",
            phoneNumber: "+62-333-444-555-666",
        },
    })

    console.log("Created 3 customers")

    
    const restaurant1 = await prisma.restaurant.create({
        data: {
            name: "TPR",
            description: "The best warteg like environment in citraland surabaya",
            isOpen: true,
        },
    })

    const restaurant2 = await prisma.restaurant.create({
        data: {
            name: "Fammart",
            description: "Your easy go to meal if everyone is confused",
            isOpen: true,
        },
    })

    const restaurant3 = await prisma.restaurant.create({
        data: {
            name: "Penyetan Bu Yeni",
            description: "This is the place where we bonded with mr evan",
            isOpen: false,
        },
    })

    console.log("Created 3 restaurants")

    
    const order1Date = new Date("2025-12-02T10:00:00")
    const order1 = await prisma.order.create({
        data: {
            customerId: customer1.id,
            restaurantId: restaurant1.id,
            itemCount: 2,
            orderedAt: order1Date,
            estimatedArrivalTime: new Date(order1Date.getTime() + (2 * 10 + 10) * 60000), 
        },
    })

    const order2Date = new Date("2025-12-02T11:30:00")
    const order2 = await prisma.order.create({
        data: {
            customerId: customer2.id,
            restaurantId: restaurant2.id,
            itemCount: 3,
            orderedAt: order2Date,
            estimatedArrivalTime: new Date(order2Date.getTime() + (3 * 10 + 10) * 60000), 
        },
    })

    const order3Date = new Date("2025-12-02T12:15:00")
    const order3 = await prisma.order.create({
        data: {
            customerId: customer1.id,
            restaurantId: restaurant2.id,
            itemCount: 1,
            orderedAt: order3Date,
            estimatedArrivalTime: new Date(order3Date.getTime() + (1 * 10 + 10) * 60000), 
        },
    })

    const order4Date = new Date("2025-12-02T13:00:00")
    const order4 = await prisma.order.create({
        data: {
            customerId: customer3.id,
            restaurantId: restaurant1.id,
            itemCount: 4,
            orderedAt: order4Date,
            estimatedArrivalTime: new Date(order4Date.getTime() + (4 * 10 + 10) * 60000), 
        },
    })

    const order5Date = new Date("2025-12-02T14:30:00")
    const order5 = await prisma.order.create({
        data: {
            customerId: customer2.id,
            restaurantId: restaurant3.id,
            itemCount: 2,
            orderedAt: order5Date,
            estimatedArrivalTime: new Date(order5Date.getTime() + (2 * 10 + 10) * 60000), 
        },
    })

    console.log("Created 5 orders")
    console.log("Seed completed successfully!")
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
