import { DeliveryStatus } from "@shared/types/delivery";

export const deliveryStatsDefaultValues: DeliveryStats = {
    delivery: {
        counts: [],
        delta: {
            diff: 0,
            percent: 0,
            type: "NEUTRAL",
            value: 0
        }
    },
    payments: [],
    deliveryPrices: {
        total: 0,
        status: {
            pending: 0,
            inProgress: 0,
            delivered: 0,
            reported: 0,
            cancelled: 0,
        },
        delta: {
            diff: 0,
            percent: 0,
            type: "NEUTRAL",
            value: 0
        }
    },
}

export type Delta = {
    type: "UP" | "DOWN" | "NEUTRAL",
    diff: number;
    percent: number;
    value: number;
}

export type DeliveryCounts = {
    counts: {
        status: DeliveryStatus,
        label: string;
        icon: string;
        color: string;
        value: number;
        percent: number;
    }[];
    delta: Delta;
}

export type DeliveryPayment = {
    ownerId: number;
    commercialName: string;
    phone: string;
    deliveries: {
        id: number;
        name: string;
        status: DeliveryStatus;
        payment: number;
    }[]
}

export type DeliveryPricesStats = {
    total: number;
    status: {
        pending: number;
        inProgress: number;
        delivered: number;
        reported: number;
        cancelled: number;
    };
    delta: Delta;
}

export type DeliveryStats = {
    delivery: DeliveryCounts,
    payments: DeliveryPayment[];
    deliveryPrices: DeliveryPricesStats;
}