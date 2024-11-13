'use client'
import { Card, CardDescription, CardHeader, CardTitle, } from "@/components/ui/card";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { Message } from "@/model/User";
import { useToast } from "@/hooks/use-toast";
import React from "react";

type MessageCardProps = {
    message: Message;
    onMessageDelete: (messageId: string) => void
}

const MessageCard = ({ message, onMessageDelete }: MessageCardProps) => {
    const { toast } = useToast();
    
    const handleDeleteConfirm = async () => {
        // TODO: Implement delete-message api
        await fetch(`/api/delete-message/${message._id}`, {
            method: 'DELETE'
        })
            .then(res => res.json())
            .then(res => {
                if (res.status > 100 && res.status < 400) {
                    toast({
                        title: 'Message not deleted',
                        variant: 'destructive'
                    })
                } else {
                    toast({
                        title: 'Message deleted',
                        description: 'The message has been successfully deleted'
                    });
                }
            })
            .catch(err => console.log(err))
            .finally(() => onMessageDelete(message._id as string));
    }

    return (
        <Card>
            <CardHeader>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive"><X className="w-5 h-5" /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete your
                                account and remove your data from our servers.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeleteConfirm}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
                {/* TODO: Change card title and Card description */}
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card Description</CardDescription>
            </CardHeader>
        </Card>
    )
}

export default MessageCard