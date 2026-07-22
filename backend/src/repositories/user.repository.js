import User from "../models/User.js";

export const createUser = (userData)=>{
    return User.create(userData)
}

export const findUserByEmail = (email)=>{
    return User.findOne({email})
}

export const findUserByEmailWithPassword = (email)=>{
    return User.findOne({email}).select("+password")
}

export const findUserById = (id)=>{
    return User.findById(id)
}