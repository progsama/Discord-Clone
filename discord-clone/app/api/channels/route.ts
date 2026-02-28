//the current error in this file is due to a current place holder file at current-profile.ts


import { NextResponse } from "next/server";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { Role } from "@prisma/client";

export async function POST(
    req: Request
) {
    try {
        const profile = await currentProfile();
        const { name } = await req.json();
        const { searchParams } = new URL(req.url);

        const serverId = searchParams.get("serverId");
        //if no profile found error
        if (!profile) {
            return new NextResponse("Unauthorized", { status: 401 });
        }
        //if server not found error
        if (!serverId) {
            return new NextResponse("Server ID missing", { status: 400 });
        }
        //only 1 channel named general
        //this is an additional check 
        if (name === "general") {
            return new NextResponse("Name cannot be 'general'", { status: 400 });
        }

        const server = await db.server.update({
            where: {
                id: serverId,
                members: {
                    some: {
                        profileId: profile.id,
                        role: {
                            //roles of members that can add channels
                            in: [Role.ADMIN, Role.MODERATOR]
                        }
                    }
                }
            },
            data: {
                channels: {
                    create: {
                        profileId: profile.id,
                        name,
                    }
                }
            }
        });

        return NextResponse.json(server);
        
    } catch (error) {
        console.log("CHANNELS_POST", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}