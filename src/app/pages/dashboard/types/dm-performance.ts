import { PackageStatus } from "@shared/types/package";

export type DmPerformanceStats = {
    status: PackageStatus;
    count: number;
    totalPrice: number;
    deliveryPrices: number;
}

export type DmPerformance = {
    dmId: number;
    name: string;
    firstName: string;
    totals: {
        count: number;
        payment: number;
        deliveryPrice: {
            total: number;
            paid: number;
        };
    };
    stats: {
        pending: DmPerformanceStats;
        inProgress: DmPerformanceStats;
        delivered: DmPerformanceStats;
        reported: DmPerformanceStats;
        canceled: DmPerformanceStats;
    };
}