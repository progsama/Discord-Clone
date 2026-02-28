import { redirect } from "next/navigation"; 
import { db } from "@/lib/db";
import { initialProfile } from "@/lib/initial_profile";
import { InitialModal } from "@/components/modals/initial-modal";

const SetupPage = async () => {
    const profile = await initialProfile();
    const server = await findServerForProfile(profile.id);

    if (server) {
        return redirect(`/servers/${server.id}`);
    }

    return <InitialModal />;
}

async function findServerForProfile(profileId: string) {
    return await db.server.findFirst({
        where: {
            members: {
                some: {
                    profileId: profileId
                }
            }
        }
    });
}

export default SetupPage;