'use client'
import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { Button } from './ui/button';
import { User } from 'next-auth';

const Navbar = () => {
    const {data: session} = useSession();
    const user: User = session?.user;
    
    // TODO: Update navbar fields and styling
    return (
        <nav className='p-4 md:p-6 shadow-md'>
            <div className='container mx-auto flex flex-col md:flex-row justify-between items-center'>
                <Link href='/'>
                    <Image src='/darkN.png' alt='logo' className='hidden dark:block' width={50} height={50}/>
                    <Image src='/lightN.png' alt='logo' className='dark:hidden' width={50} height={50}/>
                </Link>
                {
                    session ? (
                        <>
                            <span className='mr-4'>Welcome, {user.username || user.email}</span>
                            <Button className='w-full md:w-auto'>Logout</Button> 
                        </>
                    ) : (
                        <Link href='/sign-up'>
                            <Button className='w-full md:w-auto'>Login</Button>
                        </Link>
                    )
                }
            </div>
        </nav>
    )
}

export default Navbar