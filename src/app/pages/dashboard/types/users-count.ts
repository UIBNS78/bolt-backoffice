export const usersCountDefaultValues: UsersCount = {
    owners: {
        total: 0,
        news: 0,
        states: {
            pending: 0,
            confirmed: 0,
            rejected: 0,
            deleted: 0
        }
    },
    deliveryMen: {
        total: 0,
        news: 0,
        states: {
            pending: 0,
            confirmed: 0,
            rejected: 0,
            deleted: 0
        }
    }
};

export type UserStateCount = {
    total: number;
    news: number;
    states: {
        pending: number;
        confirmed: number;
        rejected: number;
        deleted: number;
    }
}

export type UsersCount = {
    owners: UserStateCount;
    deliveryMen: UserStateCount;
}