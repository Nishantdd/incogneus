import dbConnect from "@/lib/dbConnect";
import { getServerSession, User } from "next-auth";
import UserModel from "@/model/User";
import { authOptions } from "../../auth/[...nextauth]/options";

export async function DELETE(reqeust: Request, { params }: {
    params: { messageid: string }
}) {
    const { messageid } = params;
    const session = await getServerSession(authOptions);
    const user: User | undefined = session?.user;

    console.log(user)
    if (!user) {
        return Response.json({
            status: 404,
            success: false,
            message: "User not found"
        })
    }

    await dbConnect();
    try {
        const updatedUser = await UserModel.updateOne({ _id: user._id }, {
            $pull: { messages: { _id: messageid } }
        })
        if (updatedUser.modifiedCount === 0) {
            return Response.json({
                status: 404,
                success: false,
                message: "Feedback not found or already deleted"
            })
        } else {
            return Response.json({
                status: 200,
                success: true,
                message: "Feedback is successfully deleted"
            })
        }
    } catch (err) {
        console.log("Error while deleting message: ", err);
        return Response.json({
            status: 500,
            success: false,
            message: "Failed to delete feedback"
        })
    }
}