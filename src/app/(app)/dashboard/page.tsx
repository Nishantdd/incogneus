'use client'
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Message } from '@/model/User';
import { acceptMessagesSchema } from '@/schemas/acceptMessageSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { RefreshCcw } from 'lucide-react';
import MessageCard from '@/components/MessageCard';
import { User } from 'next-auth';
import { Input } from '@/components/ui/input';

const Dashboard = () => {
    const [mounted, setMounted] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSwitchLoading, setIsSwitchLoading] = useState(false);
    const [profileUrl, setProfileUrl] = useState('');
    const router = useRouter();
    const { toast } = useToast();
    const { data: session } = useSession();

    useEffect(() => {
        setMounted(true);
        if (!session || !session.user) {
            router.replace('/sign-in');
        }
        if (session?.user) {
            const { username } = session.user as User;
            setProfileUrl(`${window.location.protocol}//${window.location.host}/u/${username}`);
        }
    }, [session, router]);

    const handleDeleteMessage = (messageId: string) => {
        setMessages(messages.filter(message => message._id !== messageId));
    }

    const form = useForm<z.infer<typeof acceptMessagesSchema>>({
        resolver: zodResolver(acceptMessagesSchema),
        defaultValues: {
            acceptMessages: true
        }
    })
    const { register, watch, setValue } = form;
    const acceptMessages = watch('acceptMessages');

    const fetchAcceptMessage = useCallback(async () => {
        setIsSwitchLoading(true);
        await fetch('/api/accept-messages')
            .then(res => res.json())
            .then(res => {
                if (res.status > 100 && res.status < 400) {
                    setValue('acceptMessages', res.isAcceptingMessage);
                } else {
                    toast({
                        title: 'Error',
                        description: 'Failed to fetch message settings',
                        variant: 'destructive'
                    })
                }
            })
            .catch(err => console.log(err))
            .finally(() => setIsSwitchLoading(false));
    }, [setValue, toast])

    const fetchMessages = useCallback(async (refresh: boolean = false) => {
        setIsLoading(true);
        setIsSwitchLoading(false);
        await fetch('/api/get-messages')
            .then(res => res.json())
            .then(res => {
                const success = res.status > 100 && res.status < 400;
                if(success){
                    setMessages(res.messages);
                }
                if(refresh){
                    toast({
                        title: success ? 'Refreshed Messages' : 'Failed to refresh messages',
                        description: success ? 'Showing latest messages' : res.message,
                        variant: success ? 'default' : 'destructive'
                    })
                }
            })
            .catch(err => console.log(err))
            .finally(() => setIsLoading(false));
    }, [setIsLoading, setMessages, toast])

    useEffect(() => {
        if (!session || !session.user) return;
        fetchMessages();
        fetchAcceptMessage();
    }, [session, setValue, fetchAcceptMessage, fetchMessages])

    const handleSwitchChange = async () => {
        await fetch('/api/accept-messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ acceptMessages: !acceptMessages })
        })
            .then(res => res.json())
            .then(res => {
                const success = res.status > 100 && res.status < 500;
                if (success) {
                    setValue('acceptMessages', !acceptMessages);
                }
                toast({
                    title: res.message,
                    variant: success ? 'default' : 'destructive'
                })
            })
            .catch(err => console.log(err))
    }
    
    const copyToClipboard = () => {
        navigator.clipboard.writeText(profileUrl);
        toast({
            title: 'URL copied',
            description: 'Your unique link is copied to your clipboard'
        })
    }
    
    if (!mounted) {
        return null;
    }
    
    return (
        <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 rounded w-full max-w-6xl">
            <h1 className="text-4xl font-bold mb-4">User Dashboard</h1>

            <div className="mr-6 mb-8">
                <h2 className="text-lg font-semibold mb-2">Create Your Unique Link</h2>{' '}
                <div className="flex items-center">
                    <Input
                        type='text'
                        value={profileUrl}
                        disabled={true}
                        className='p-2 mr-2'
                    />
                    <Button onClick={copyToClipboard}>Copy</Button>
                </div>
            </div>

            <div className="mb-8">
                <Switch
                    {...register('acceptMessages')}
                    checked={acceptMessages}
                    onCheckedChange={handleSwitchChange}
                    disabled={isSwitchLoading}
                />
                <span className="ml-2">
                    Accept Feedbacks: {acceptMessages ? 'On' : 'Off'}
                </span>
            </div>
            <Separator />

            <Button
                className="mt-4"
                variant="outline"
                onClick={(e) => {
                    e.preventDefault();
                    fetchMessages(true);
                }}
            >
                <RefreshCcw className={`h-4 w-4 ${isLoading && "animate-spin-reverse"}`} />
            </Button>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {messages.length > 0 ? (
                    messages.map((message) => (
                        <MessageCard
                            key={message._id as React.Key}
                            message={message}
                            onMessageDelete={handleDeleteMessage}
                        />
                    ))
                ) : (
                    <p>No messages to display.</p>
                )}
            </div>
        </div>
    )
}

export default Dashboard