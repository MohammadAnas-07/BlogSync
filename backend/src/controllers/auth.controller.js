import { registerUser } from "../services/auth.service.js";
import ApiError from "../utils/ApiError.js";
import apiResponse from "../utils/apiResponse.js";

export const register = async(req,res,next)=>{
    try {
        const {name, email,password} = req.body;

        // Basic validation
        if(!name || !email || !password){
            throw new ApiError(400,"All fields are required")
        }

        const user = await registerUser({
            name,
            email,
            password
        })

        return apiResponse({
            res,
            statusCode: 201,
            success:true,
            message: "User registered successfully",
            data: user,
        })
    } catch (error) {
        next(error)
    }
}