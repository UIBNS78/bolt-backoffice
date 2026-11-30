import { ValueOf } from "@shared/types/owner-plan";

export const CHART_FILTER: {
    week: "week";
    month: "month";
    year: "year";
} = {
    week: "week",
    month: "month",
    year: "year",
} as const;
export type ChartFilterType = ValueOf<typeof CHART_FILTER>;

export type ChartFilter = {
    filter: ChartFilterType;
    date: Date;
}