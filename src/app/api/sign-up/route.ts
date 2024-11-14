import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { signUpSchema } from "@/schemas/signUpSchema";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";

export async function POST(request: Request) {
    await dbConnect()
    try {
        
        const { username, email, password } = await request.json()
        const result = signUpSchema.safeParse({ username, email, password })
        if(!result.success){
            return Response.json({
                status: 400,
                success: false,
                message: 'Invalid input parameters'
            })
        }

        const verifiedUser = await UserModel.findOne({username, isVerified: true})
        if(verifiedUser){
            return Response.json({
                status:400,
                success: false,
                message: "Username is already taken"
            })
        }

        const registeredUser = await UserModel.findOne({email})
        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString()
        if(registeredUser){
            if(registeredUser.isVerified){
                return Response.json({
                    status: 400,
                    success: false,
                    message: "Email is already registered."
                })
            }
            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours() + 1);
            registeredUser.verifyCode = verifyCode;
            registeredUser.verifyCodeExpiry = expiryDate;
            await registeredUser.save({validateBeforeSave: false});
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);
            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours() + 1);

            const newUser = await UserModel.create({
                username,
                email,
                password: hashedPassword,
                verifyCode,
                verifyCodeExpiry: expiryDate,
                isVerified: false,
                isAcceptingMessage: true,
                messages: []
            })
            if(!newUser){
                return Response.json({
                    status: 500,
                    success: false,
                    message: "Failed to register user"
                })
            }
        }

        // send verification email
        const emailResponse = await sendVerificationEmail( email, username, verifyCode )
        if(!emailResponse.success) return Response.json({
            status: 500,
            success: false,
            message: emailResponse.message
        });
        
        return Response.json({
            status: 200,
            success: true,
            message: "User registered successfully. Please verify the email."
        });
    } catch (err) {
        console.error('Error registering user', err)
        return Response.json({
            status: 500,
            success: false,
            message: "Error registering user"
        })
    }
}