import { generateNumberID } from "../util.js";
import { Auth0User, User } from "../../types.js";
import { addNewUser, getUserByUserName } from "../Database/dbObjectMapping.js";
// import { uploadAvatar } from "./blob.js";
export async function checkUser(user:Auth0User):Promise<User>{
    let userDetails = await getUserByUserName(user.nickname)
    if(userDetails!=null) return userDetails
    //await uploadAvatar(user.picture,user.nickname)||
    let newUser =  {
        id: generateNumberID(user.nickname),
        name: user.displayName,
        username: user.nickname,
        email: user.emails[0].value,
        avatar: user.picture,//TODO: Save in blob
        rankScore: 0
    }
    //Error can happen here
    await addNewUser(newUser)// DANGER: no await
    return newUser
}
