'use client'
import { Card, CardFooter, CardHeader, CardTitle, } from "@/components/ui/card";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { Message } from "@/model/User";
import { useToast } from "@/hooks/use-toast";
import dayjs from "dayjs";
import React from "react";

type MessageCardProps = {
    message: Message;
    onMessageDelete: (messageId: string) => void
}

const MessageCard = ({ message, onMessageDelete }: MessageCardProps) => {
    const { toast } = useToast();

    const handleDeleteConfirm = async () => {
        await fetch(`/api/delete-message/${message._id}`, {
            method: 'DELETE'
        })
            .then(res => res.json())
            .then(res => {
                if (res.status <= 100 || res.status >= 400) {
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
        <Card className="relative py-9">
            <CardHeader>
                <CardTitle>{message.content}</CardTitle>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="ghost" className="absolute top-1 right-2" size='sm'><X size={2} /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete this feedback and remove it from our servers.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeleteConfirm}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardHeader>
            <CardFooter>
                <div className="text-sm">
                    {dayjs(message.createdAt).format('MMM D, YYYY h:mm A')}
                </div>
            </CardFooter>
        </Card>
    )
}

export default MessageCard