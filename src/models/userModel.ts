export interface CreateCustomerRequest {
    name: string
    phoneNumber: string
}

export interface UpdateCustomerNameRequest {
    name: string
}

export interface UpdateCustomerPhoneRequest {
    phoneNumber: string
}

export interface CustomerResponse {
    id: number
    name: string
    phoneNumber: string
    createdAt: Date
    updatedAt: Date
}


export interface CreateRestaurantRequest {
    name: string
    description?: string
    isOpen?: boolean
}

export interface UpdateRestaurantNameRequest {
    name: string
}

export interface UpdateRestaurantDescriptionRequest {
    description: string
}

export interface UpdateRestaurantStatusRequest {
    isOpen: boolean
}

export interface RestaurantResponse {
    id: number
    name: string
    description?: string
    isOpen: boolean
    createdAt: Date
    updatedAt: Date
}


export interface CreateOrderRequest {
    customerId: number
    restaurantId: number
    itemCount: number
}

export interface OrderResponse {
    id: number
    customerId: number
    restaurantId: number
    itemCount: number
    orderedAt: Date
    estimatedArrivalTime: Date
    customer?: {
        id: number
        name: string
        phoneNumber: string
    }
    restaurant?: {
        id: number
        name: string
        description?: string
        isOpen: boolean
    }
}
