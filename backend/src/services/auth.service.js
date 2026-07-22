import ApiError from "../utils/ApiError.js";
import { createUser,findUserByEmail, findUserById } from "../repositories/user.repository.js";

export const registerUser = async(userData)=>{

    const {name,email,password} = userData

    const existingUser = await findUserByEmail(email)

        if(existingUser){
            throw new ApiError(409,"User already exists")
        }

        const user = await createUser({
            name,
            email,
            password,
        })
        

     const createdUser = await findUserById(user._id)

     return createdUser;   
}
