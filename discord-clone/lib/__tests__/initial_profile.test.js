import {initialProfile} from "@/lib/initial_profile";
import {currentUser, redirectToSignIn} from "@clerk/nextjs";
import {db} from "@/lib/db";

jest.mock("@clerk/nextjs", () => ({
    currentUser: jest.fn(),
    redirectToSignIn: jest.fn(),
}));

jest.mock("../db", () => ({
    db:{
        profile:{
            findUnique: jest.fn(),
            create: jest.fn(),
         }
    }
}));

describe("initialProfile", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("Should redirect to sign in if no user is logged in", async () => {
        //Simulate no user logged in yet
        currentUser.mockReturnValue(null);
        await initialProfile();
        expect(redirectToSignIn).toHaveBeenCalled();
    })
});

it("Should call db.profile.findUnique when checking for an existing profile", async () =>{
    //Simulate a user logging in
    currentUser.mockReturnValue({id:"user00"});

    db.profile.findUnique.mockResolvedValue({userId:"user00"});

    await initialProfile();

    expect(db.profile.findUnique).toHaveBeenCalledWith({
        where: {userId:"user00"},
    });

});