'use client'
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useDebounceValue, useDebounceCallback } from "usehooks-ts";
import * as z from "zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { signUpSchema } from "@/schemas/signUpSchema";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react";

const page = () => {
    const [username, setUsername] = useState('');
    const [usernameMessage, setUsernameMessage] = useState('')
    const [isCheckingUsername, setIsCheckingUsername] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const debounced = useDebounceCallback(setUsername, 500);
    const { toast } = useToast();
    const router = useRouter();

    // zod implementation
    const form = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            username: '',
            email: '',
            password: ''
        }
    });

    useEffect(() => {
        const checkUsernameUnique = async () => {
            setUsernameMessage('');
            if(username){
                setIsCheckingUsername(true);
                await fetch(`/api/check-username-unique?username=${username}`)
                    .then(res => res.json())
                    .then(res => {
                        const success = res.status >= 100 && res.status < 500 && res.message;
                        setUsernameMessage(success ? res.message : 'Error checking username');
                    })
                    .catch(err => console.log(err))
                    .finally(() => setIsCheckingUsername(false));
            }
        }
        checkUsernameUnique();
    }, [username])
    
    const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
        setIsSubmitting(true);
        await fetch(`/api/sign-up`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(res => res.json())
        .then(res => {
            const success = res.status > 100 && res.status < 400;
            toast({
                title: success ? 'Success' : 'Failed',
                description: res.message,
                variant: success ? 'default' : 'destructive',
            })
            success && router.replace(`/verify/${username}`)
        })
        .catch(err => console.log(err))
        .finally(() => setIsSubmitting(false));
    }
    
    return (
        <div className="flex justify-center items-center min-h-screen font-[family-name:var(--font-geist-sans)]">
            <div className="w-full max-w-md p-8 space-y-8 rounded-lg shadow-md">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                        Sign Up
                    </h1>
                    <p className="mb-4 text-xl font-semibold">Sign up to create account</p>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            name="username"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Username</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter your username"
                                        {...field}
                                        onChange={(e: any) => {
                                            field.onChange(e)
                                            debounced(e.target.value)
                                        }}
                                    />
                                </FormControl>
                                {isCheckingUsername && <Loader2 size={20} className="animate-spin" />}
                                <p className={`text-sm ${usernameMessage.includes('unique') ? 'text-green-500' : 'text-red-500'}`}>
                                    {usernameMessage}
                                </p>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            name="email"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter your email" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            name="password"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="Enter your password" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                        >
                            {
                                isSubmitting ? (
                                    <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                                    </>
                                ) : ('Signup')
                            }
                        </Button>
                    </form>
                </Form>
                <div className="text-center mt-4">
                    <p>
                        Already a member?{' '}
                        <Link href="/sign-in" className="text-blue-600 hover:text-blue-800">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default page