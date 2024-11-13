import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { verifySchema } from "@/schemas/verifySchema";

export async function POST(request: Request){
    await dbConnect();
    try{
        const { username, code } = await request.json();
        const result = verifySchema.safeParse({ code });
        if(!result.success){
            return Response.json({
                status: 400,
                success: false,
                message: "Invalid code format"
            })
        }

        // Sometimes spaces are converted to % so a fail-safe method is used to avoid any errors
        const decodedUsername = decodeURIComponent(username);
        const user = await UserModel.findOne({ username: decodedUsername });
        if(!user){
            return Response.json({
                status: 500,
                success: false,
                message: "User not found"
            })
        }

        if(user.isVerified){
            return Response.json({
                status: 200,
                success: true,
                message: "User already verified"
            })
        }

        const isCodeValid = user.verifyCode === code;
        const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date();
        if(isCodeValid && isCodeNotExpired){
            user.isVerified = true;
            await user.save();

            return Response.json({
                status: 200,
                success: false,
                message: "Account verified successfully"
            })
        } else if(!isCodeNotExpired) {
            return Response.json({
                status: 400,
                success: false,
                message: "Verification code has expired, please signup again to get a new code"
            })
        } else {
            return Response.json({
                status: 400,
                success: false,
                message: "Incorrect verifcation code"
            })
        }
    } catch(err) {
        console.error("Error verifying user : ", err);
        return Response.json({
            status: 500,
            success: false,
            message: "Error verifying user"
        })
    }
}