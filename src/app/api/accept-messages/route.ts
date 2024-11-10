import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { authOptions } from "../auth/[...nextauth]/options";
import { getServerSession } from "next-auth";
import { User } from "next-auth";
import mongoose from "mongoose";

export async function POST(request: Request) {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const user: User | undefined = session?.user;

    if(!user){
        return Response.json({
            status: 401,
            success: false,
            message: "Not Autheticated"
        })
    }

    const userId = user._id;
    const { acceptMessages } = await request.json();

    try {
        const updatedUser = await UserModel.findByIdAndUpdate(
            userId, 
            { isAcceptingMessage: acceptMessages }, 
            { new: true }
        ).lean();

        if(!updatedUser){
            return Response.json({
                status: 401,
                success: false,
                message: "Failed to update message acceptance status"
            })
        }

        return Response.json({
            status: 200,
            success: true,
            message: "Successfully updated message acceptance status",
            updatedUser
        })
    } catch (err) {
        console.log("Failed to update user status to accept messages: ", err);
        return Response.json({
            status: 500,
            success: false,
            message:"Failed to update user status to accept messages"
        })   
    }
}

export async function GET(request: Request){
    await dbConnect();
    const session = await getServerSession(authOptions);
    const user: User | undefined = session?.user;

    if(!user){
        return Response.json({
            status: 401,
            success: false,
            message: "Not Autheticated"
        })
    }

    try{
        const userId = new mongoose.Types.ObjectId(user._id);
        const foundUser = await UserModel.findOne(userId).lean();
        if(!foundUser){
            return Response.json({
                status: 404,
                success: false,
                message: "User not found"
            })
        }

        return Response.json({
            status: 200,
            success: true,
            isAcceptingMessages: foundUser.isAcceptingMessage
        })
    } catch(err) {
        console.log("Error in fetching message accpetance status : ", err);
        return Response.json({
            status: 500,
            success: false,
            message: "Error in fetching message accpetance status"
        })
    }
}