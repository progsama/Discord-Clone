import { Hash } from "lucide-react"

interface ChatWelcomeProps {
    name: string,
    type: "channel" | "conversation"
}

export const ChatWelcome = ({
    name,
    type
}: ChatWelcomeProps) => {
    const isChannel = type === "channel";

    const welcomeMessage = isChannel ? `Welcome to #${name}` : `${name}`;
    const description = isChannel 
        ? `This is the start of the #${name} channel.`
        : `This is the start of your conversation with ${name}`;

    return (
        <div className="space-y-2 px-4 mb-4">
            {isChannel && (
                <div className="h-[75px] w-[75px] rounded-full bg-zinc-500 dark:bg-zinc-700 flex items-center justify-center">
                    <Hash className="h-12 w-12 text-white"/>
                </div>
            )}
            <p className="text-xl md:text-3xl font-bold">{welcomeMessage}</p>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">{description}</p>
        </div>
    )
}
