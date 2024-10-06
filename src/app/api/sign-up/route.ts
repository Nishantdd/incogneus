import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";

export async function POST(request: Request) {
    await dbConnect()

    try {
        const { username, email, password } = await request.json()
        return Response.json({
            status:200,
            success: true,
            message: "Request successfully returned",
        })
    } catch (err) {
        console.error('Error registering user', err)
        return Response.json({
            status: 500,
            success: false,
            message: "Error registering user"
        })
    }
}