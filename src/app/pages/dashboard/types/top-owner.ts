import { CloudinaryImage } from "@shared/types/common";

export type TopOwner = {
    ownerId: number;
    commercialName: string;
    profilePicture: CloudinaryImage | null;
    totalPackages: number;
    totalPayments: number;
}