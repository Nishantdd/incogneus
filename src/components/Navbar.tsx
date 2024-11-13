'use client'
import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { Button } from './ui/button';
import { User } from 'next-auth';
import { CheckIcon, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const Navbar = () => {
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const { data: session } = useSession();
    const { toast } = useToast();
    const router = useRouter();
    const user: User = session?.user;

    const handleLogout = async () => {
        setIsLoggingOut(true);
        const result = await signOut({
            redirect: false,
            callbackUrl: '/'
        })

        toast({
            action: (
                <div className="w-full flex items-center">
                    <CheckIcon className="mr-2" />
                    Successfully logged out
                </div>
            ),
        })

        if (result?.url) {
            // TODO: Not goind to home
            router.replace(result.url)
        }
        setIsLoggingOut(false);
    }

    return (
        <nav className='p-2 md:p-2 shadow-md dark:border-b dark:border-b-[#27272a]'>
            <div className='container mx-auto flex flex-col md:flex-row justify-between items-center'>
                <Link href='/'>
                    <Image src='/darkN.png' alt='logo' className='hidden dark:block' width={50} height={50} />
                    <Image src='/lightN.png' alt='logo' className='dark:hidden' width={50} height={50} />
                </Link>
                {
                    session ? (
                        <>
                            <span>Welcome, {user.username || user.email}</span>
                            <Button className='w-full md:w-auto' onClick={handleLogout}>
                            {
                                isLoggingOut ? (
                                    <>
                                    <Loader2 className="h-4 w-4 animate-spin" />Logout
                                    </>
                                ) : ('Logout')
                            }
                            </Button>
                        </>
                    ) : (
                        <Link href='/sign-in'>
                            <Button className='w-full md:w-auto'>Login</Button>
                        </Link>
                    )
                }
            </div>
        </nav>
    )
}

export default Navbar