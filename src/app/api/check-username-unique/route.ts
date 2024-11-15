import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { z } from "zod";
import { usernameValidation } from "@/schemas/signUpSchema";

const UsernameQuerySchema = z.object({
    username: usernameValidation
})

export async function GET(request: Request) {
    await dbConnect();
    try {
        const { searchParams } = new URL(request.url);
        const queryParam = { username: searchParams.get('username') };

        // validate with zod
        const result = UsernameQuerySchema.safeParse(queryParam);
        if(!result.success){
            const usernameErrors = result.error.format().username?._errors || []
            return Response.json({
                status: 400,
                success: false,
                message: usernameErrors?.length > 0 ? usernameErrors.join(', ') : 'Invalid query parameters'
            })
        }

        const { username } = result.data;
        const existingVerifiedUser = await UserModel.findOne({ username, isVerified: true });
        if (existingVerifiedUser){
            return Response.json({
                status: 400,
                success: false,
                message: "Username is already taken"
            })
        } else {
            return Response.json({
                status: 200,
                success: true,
                message: "Username is unique"
            })
        }
    } catch (err) {
        console.error("Error while validating username : ", err);
        return Response.json({
            status: 500,
            success: false,
            message: "Error checking username"
        })
    }
}

export const dynamic = 'force-dynamic';