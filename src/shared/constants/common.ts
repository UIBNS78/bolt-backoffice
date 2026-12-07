export const pusherChannel: {
    ADMIN: "admin-channel"
} = {
    ADMIN: "admin-channel"
} as const;

export const pusherEvent: {
    NOTIFICATIONS: "new-notification";
    USER_PRESENCE: "user-presence";
    DELIVERY: "delivery";
    PACKAGE: "package";
    DELIVERY_AND_PACKAGE: "delivery-and-package";
} = {
    NOTIFICATIONS: "new-notification",
    USER_PRESENCE: "user-presence",
    DELIVERY: "delivery",
    PACKAGE: "package",
    DELIVERY_AND_PACKAGE: "delivery-and-package"
} as const;
