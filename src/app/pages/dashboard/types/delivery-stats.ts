import { DeliveryStatus } from "@shared/types/delivery";
import { PackageStatus } from "@shared/types/package";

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
        totals: [],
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
    totals: {
        status: PackageStatus;
        value: number;
    }[];
    delta: Delta;
}

export type DeliveryStats = {
    delivery: DeliveryCounts,
    payments: DeliveryPayment[];
    deliveryPrices: DeliveryPricesStats;
}