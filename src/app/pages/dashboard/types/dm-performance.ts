import { PackageStatus } from "@shared/types/package";

export type DmPerformanceStats = {
    status: PackageStatus;
    count: number;
    totalPrice: number;
}

export type DmPerformance = {
    dmId: number;
    name: string;
    firstName: string;
    totalCount: number;
    payment: number;
    deliveryPrices: number;
    stats: {
        pending: DmPerformanceStats;
        inProgress: DmPerformanceStats;
        delivered: DmPerformanceStats;
        reported: DmPerformanceStats;
        canceled: DmPerformanceStats;
    };
}