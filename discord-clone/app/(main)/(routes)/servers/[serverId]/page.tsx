import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { redirectToSignIn } from "@clerk/nextjs";
import {redirect} from "next/navigation"

interface ServerIdPagePrps{
    params:{
        serverId: string;
    }
}

const ServerIdPage = async ({
    params
}: ServerIdPagePrps)=> {
    const profile=await currentProfile();
    //check user profile
    if(!profile){
        return redirectToSignIn();
    }
    //connect to database and retrive need server and channel
    const server =await db.server.findUnique({
        where: {
            id: params.serverId,
            members:{
                some:{
                    profileId: profile.id,

                }
            }
        },
        include:{
            channels:{
                where:{
                    name:"general"
                },
                orderBy:{
                    createdAt:"asc"
                }
            }
        }
    })

    const initialChannel=server?.channels[0];
    //error check for general channel precaution that should not happen
    if (initialChannel?.name !== "general"){
        return null;
    }

    return redirect(`/servers/${params.serverId}/channels/${initialChannel?.id}`)

}
 
export default ServerIdPage;