"use client"
import TextField from "@/component/Form/TextField"
import { Hotel } from "@/types/Hotel"
import CalenderField from "@/component/Form/CalenderField"
import { ChangeEvent, useState } from "react";
import { getFormattedPrice } from "@/helpers/format/money";
import Button from "@/component/Button";
import { reserveHotelById } from "@/actions/reservations/actions"; 
import Alert from "@/component/Alert";
import { useActionState } from "react";

type BookingHotelFormType = {
    hotel: Hotel;
}

const getNightsInHotel = (checkin: string | null, checkout: string | null) => {
    if (!checkin || !checkout) return 0;

    const start = new Date(checkin).getTime();
    const end = new Date(checkout).getTime();

    const millinsecondsDiff = end - start;

    const nights = millinsecondsDiff / (1000 * 60 * 60 * 24);
    return nights;
};

const initialState = {message: '', error: false}

const HotelBookingForm = ({ hotel }: BookingHotelFormType) => {
    const [state, formAction] = useActionState(reserveHotelById, initialState);
    const today = new Date().toISOString().substring(0, 10)
    const [checkinDate, setCheckinDate] = useState<string | null>(null);
    const [checkoutDate, setCheckoutDate] = useState<string | null>(null);
    const estimatedPrice = getNightsInHotel(checkinDate, checkoutDate) * hotel.price;

    return (
        <form action={formAction} className="flex w-full flex-col mt-2">
            <TextField  
                id="hotelId"
                name="hotelId"
                defaultValue={hotel.id}
                label="ID do Hotel"
                readOnly
                hidden
            />
            <div className="w-full flex">
                <CalenderField  
                    id="checkIn"
                    name="checkIn"
                    label="Data de Check-in"
                    className="w-full m-5"
                    required
                    min={today}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        setCheckinDate(event.target.value);
                    }}
                />
                <CalenderField  
                    id="checkOut"
                    name="checkOut"
                    label="Data de Check-out"
                    className="w-full m-5"
                    required
                    min={checkinDate ?? today}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        setCheckoutDate(event.target.value);  
                    }}
                />
            </div>
            <div className="flex w-full justify-between font-bold mt-6">
                <span>Valor total</span>
                <span>{getFormattedPrice(estimatedPrice)}</span>
            </div>
            <div>
                <hr className="mt-10"/>
                {state.error && (
                    <Alert type="danger">{state.message}</Alert>
                )}
                <Button appearance="primary" type="submit" disabled={false} className="mt-10 block">Reservar</Button>
            </div>
        </form>
    )
}

export default HotelBookingForm