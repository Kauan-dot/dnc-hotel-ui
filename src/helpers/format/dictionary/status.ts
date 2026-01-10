import { ReservationStatus } from "@/types/Reservation"

export const STATUS = {
    APROVED: 'APROVED',
    PENDING: 'PENDING',
    CANCELED: 'CANCELED',
}

export const STATUS_DICT = {
    [STATUS.APROVED]: 'Aprovado',
    [STATUS.PENDING]: 'Pendente',
    [STATUS.CANCELED]: 'Cancelado',
}

export const getFormattedStatus = (status: ReservationStatus) => {
    return STATUS_DICT[status] || 'Erro ao buscar status'
}