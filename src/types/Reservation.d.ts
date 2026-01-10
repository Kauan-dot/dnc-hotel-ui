import { Hotel } from "./Hotel";
import { User } from "./User"

export type ReservationStatus = 'APROVED' | 'PENDING' | "CANCELED";

export type Reservation = {
    id: number,
    userId: number,
    hotelId: number,
    checkIn: string,
    checkOut: string
    total: number,
    status:ReservationStatus,
    createAt: string,
    updatedAt: string,
    user: User,
    hotel: Hotel
}