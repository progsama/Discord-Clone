import { currentProfile } from "@/lib/current-profile";
import { redirect } from "next/navigation";
import { Role } from "@prisma/client";

import { Hash, ShieldAlert, ShieldCheck } from "lucide-react";

import { db } from "@/lib/db"
import { ServerHeader } from "./server-header";
import { ServerSearch } from "./server-search";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ServerSection } from "@/components/server/server-section";
import { ServerChannel } from "./server-channel";
import { ServerMember } from "./server-member";

interface ServerSidebarProps {
    serverId: string;
}

const iconMap = <Hash className="mr-2 h-4 w-4" />;
const roleIconMap = {
    [Role.GUEST]: null,
    [Role.MODERATOR]: <ShieldCheck className="h-4 w-4 ml-2 text-indigo-500" />,
    [Role.ADMIN]: <ShieldAlert className="h-4 w-4 ml-2 text-rose-500" />
}


export const ServerSidebar = async ({
    serverId }: ServerSidebarProps) => {
    const profile = await currentProfile();

    if (!profile) {
        return redirect("/");
    }
    const server = await db.server.findUnique({
        where: {
            id: serverId,
        },
        include: {
            channels: {
                orderBy: {
                    createdAt: "asc",
                },
            },
            members: {
                include: {
                    profile: true,
                },
                orderBy: {
                    role: "asc",
                }
            }
        }
    });

    const Channels = server?.channels;

    const members = server?.members.filter((member) => member.profileId !== profile.id)


    if (!server) {
        return redirect("/");
    }
    const role = server.members.find((member) => member.profileId === profile.id)?.role;

    return (
        <div className="flex flex-col h-full text-primary w-full dark:bg-[#2B2D31] bg-[#F2F3F5]">
            <ServerHeader
                server={server}
                role={role}
            />
            <ScrollArea className="flex-1 px-3">
                <div
                    className="mt-2"
                >
                    <ServerSearch
                        data={[
                            {
                                label: "Text Channels",
                                type: " channel ",
                                data: Channels?.map((channel) => ({
                                    id: channel.id,
                                    name: channel.name,
                                    icon: iconMap,
                                }))
                            },

                            {
                                label: "Members",
                                type: " member ",
                                data: members?.map((member) => ({
                                    id: member.id,
                                    name: member.profile.name,
                                    icon: roleIconMap[member.role],
                                }))
                            }
                        ]}
                    />
                </div>

                <Separator className="bg-zinc-200 dark:bg-zinc-700 rounded-md my-2" />

                {!!Channels?.length && (
                    <div className="mb-2">
                        <ServerSection
                            sectionType="channels"
                            role={role}
                            label="Channels"
                        />
                        <div className="space-y-[2px]">
                            {Channels.map((channel) => (
                                <ServerChannel
                                    key={channel.id}
                                    channel={channel}
                                    role={role}
                                    server={server}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {!!members?.length && (
                    <div className="mb-2">
                        <ServerSection
                            sectionType="members"
                            role={role}
                            label="Members"
                            server={server}
                        />
                        <div className="space-y-[2px]">
                            {members.map((member) => (
                                <ServerMember
                                    key={member.id}
                                    member={member}
                                    server={server}
                                />
                            ))}
                        </div>
                    </div>
                )}

            </ScrollArea>


        </div>

    )
}
