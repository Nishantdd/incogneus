'use client'
import SuggestedMessageSkeleton from "@/components/SuggestedMessageSkeleton";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from "@/components/ui/form";
import { ArrowUpRightIcon, Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { Fragment, useState } from "react";
import { messageSchema } from "@/schemas/messageSchema";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";

const PublicLink = () => {
    const [isSending, setIsSending] = useState(false);
    const [messages, setMessages] = useState<string[]>(["If you could travel anywhere in the world right now, where would you go?", "What's the best advice you've ever received, and from whom?", "What's something you're looking forward to doing in the next year?"]);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const { username } = useParams<{ username: string }>();

    const { toast } = useToast();
    const form = useForm<z.infer<typeof messageSchema>>({
        resolver: zodResolver(messageSchema),
        defaultValues: {
            content: '',
        }
    });

    const handleSuggestions = async () => {
        setIsSuggesting(true);
        await fetch('/api/suggest-messages', {cache: 'no-store'})
            .then(res => res.json())
            .then(res => {
                if (res.status <= 100 || res.status >= 400) {
                    toast({
                        title: 'Failed',
                        description: res.message,
                        variant: 'destructive'
                    })
                } else {
                    const questions = res.questions;
                    const result = questions.split("||").map((question: string) => question.trim());
                    setMessages(result);
                }
            })
            .catch(err => console.log(err))
            .finally(() => setIsSuggesting(false));
    }

    const handleSetMessage = (message: string) => {
        form.setValue('content', message)
    }

    const onSubmit = async (data: { content: string }) => {
        setIsSending(true);
        await fetch(`/api/send-message`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...data, username })
        })
            .then(res => res.json())
            .then(res => {
                const success = res.status > 100 && res.status < 400;
                toast({
                    title: success ? 'Success' : 'Failed',
                    description: res.message,
                    variant: success ? 'default' : 'destructive',
                })
                success && form.reset();
            })
            .catch(err => console.log(err))
            .finally(() => setIsSending(false));
    }

    return (
        <div className="flex flex-col items-center justify-center px-4 md:px-24 py-16">
            <section className='text-center mb-16 md:mb-20'>
                <h1 className='text-2xl md:text-5xl font-bold'>
                    Public Feedback Form
                </h1>
            </section>
            <section className="mb-16 md:mb-20 w-2/3">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid w-full gap-3">
                        <FormField
                            name="content"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Send Anonymous Message to {`@${username}`}</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Write your anonymous message here..." rows={4} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex mt-4 gap-x-2">
                            <Button type="submit">{isSending && <Loader2 className="h-4 w-4 animate-spin" />} Send</Button>
                            <Button type="button" onClick={handleSuggestions}>{isSuggesting && <Loader2 className="h-4 w-4 animate-spin" />} Suggest Messages</Button>
                        </div>
                    </form>
                </Form>
            </section>
            {isSuggesting ? (
                <SuggestedMessageSkeleton />
            ) : (
                <ScrollArea className="h-auto w-2/3 rounded-md border">
                    <div className="p-4">
                        <h4 className="mb-8 text-xl font-medium leading-none">Suggested Messages</h4>
                        <div className="flex flex-col justify-center items-center">
                            {messages.map((message, index, arr) => {
                                const isLast = index == arr.length - 1;
                                return <Fragment key={index}>
                                    <Button variant='ghost' className={`w-full text-sm text-center py-6`} onClick={() => handleSetMessage(message)}>
                                        {message} <ArrowUpRightIcon size={8} />
                                    </Button >
                                    {!isLast && <Separator className="my-2" />}
                                </Fragment>
                            })}
                        </div>
                    </div>
                </ScrollArea>
            )
            }
        </div >
    )
}

export default PublicLink