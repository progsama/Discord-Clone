import { auth } from "@clerk/nextjs/server";

import { db } from "./db";

export const currentProfile = async () => {
    const userId = getUserId();
    if (!userId) return null;
    return await findProfile(userId);
}

function getUserId() {
    const { userId } = auth();
    return userId;
}

async function findProfile(userId: string) {
    return await db.profile.findUnique({
        where: { userId }
    });
}