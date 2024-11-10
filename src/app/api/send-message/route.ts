import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { Message } from "@/model/User";
import { authOptions } from "../auth/[...nextauth]/options";
import { getServerSession } from "next-auth";
import { User } from "next-auth";

export async function POST(request: Request){
    await dbConnect();
    const { username, content } = await request.json();

    try{
        const user = await UserModel.findOne({ username });
        if(!user){
            return Response.json({
                status: 401,
                success: false,
                message: "User not found"
            })
        }

        // if user is not accepting the messages
        if(!user.isAcceptingMessage){
            return Response.json({
                status: 403,
                success: false,
                message: "User is not accepting the messages"
            })
        }

        const newMessage = { content, createdAt: new Date() };
        user.messages.push(newMessage as Message);
        await user.save();
        return Response.json({
            status: 200,
            success: true,
            messages: "Message sent successfully"
        })
    } catch(err) {
        console.log("An unexpected error occured: ", err);
        return Response.json({
            status: 500,
            success: false,
            message: "Internal server error"
        })
    }
}