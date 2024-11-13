import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { authOptions } from "../auth/[...nextauth]/options";
import { getServerSession } from "next-auth";
import { User } from "next-auth";
import mongoose from "mongoose";

export async function GET(request: Request) {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const user: User | undefined = session?.user;
    if(!user){
        return Response.json({
            status: 401,
            success: false,
            message: "Not Authenticated"
        })
    }

    const userId = new mongoose.Types.ObjectId(user._id);
    try {
        const userMessages = await UserModel.aggregate([
            { $match: { _id: userId }},
            { $unwind: '$messages' },
            { $sort: { 'messages.createdAt': -1 }},
            { $group: { _id: '$_id', messages: { $push: '$messages' }}}
        ])

        if(!userMessages || userMessages.length === 0){
            return Response.json({
                status: 401,
                success: false,
                message: userMessages ? "No messages received" : "User not found"
            })
        }

        return Response.json({
            status: 200,
            success: true,
            messages: userMessages[0].messages
        })
    } catch (err) {
        console.log("Unexpected error occured while fetching messages: ", err);
        return Response.json({
            status: 500,
            success: false,
            message: "Unable to fetch messages"
        })
    }
}