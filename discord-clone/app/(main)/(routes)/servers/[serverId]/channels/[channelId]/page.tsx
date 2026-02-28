import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { ChannelType } from "@prisma/client";

import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";

import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";

interface ChannelIdPageProps {
    params: {
        serverId: string;
        channelId: string;
    }
}

// Fetch channel and member data based on channelId and serverId
const fetchChannelData = async (channelId: string, serverId: string, profileId: string | undefined) => {
    const channel = await db.channel.findUnique({
        where: {
            id: channelId,
        },
    });

    const member = await db.member.findFirst({
        where: {
            serverId,
            profileId,
        }
    });

    return { channel, member };
};

// ChannelIdPage Component
const ChannelIdPage = async ({ params }: ChannelIdPageProps) => {
    const profile = await currentProfile();

    if (!profile) {
        redirectToSignIn();
    }

    const { channel, member } = await fetchChannelData(params.channelId, params.serverId, profile?.id);

    if (!channel || !member) {
        redirect("/");
    }

    // Render UI based on channel type
    const renderChannelContent = () => {
        switch (channel.type) {
            case ChannelType.TEXT:
                return (
                    <>
                        <ChatMessages
                            member={member}
                            name={channel.name}
                            chatId={channel.id}
                            type="channel"
                            apiUrl="/api/messages"
                            socketUrl="/api/socket/messages"
                            socketQuery={{
                                channelId: channel.id,
                                serverId: channel.serverId,
                            }}
                            paramKey="channelId"
                            paramValue={channel.id}
                        />
                        <ChatInput
                            name={channel.name}
                            type="channel"
                            apiUrl="/api/socket/messages"
                            query={{
                                channelId: channel.id,
                                serverId: channel.serverId,
                            }}
                        />
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-white dark:bg-[#313338] flex flex-col h-full">
            <ChatHeader
                name={channel.name}
                serverId={channel.serverId}
                type="channel"
            />
            {renderChannelContent()}
        </div>
    );
};

export default ChannelIdPage;
