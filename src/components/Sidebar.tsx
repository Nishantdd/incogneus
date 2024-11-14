'use client'
import { useRouter, usePathname } from "next/navigation"
import { Button } from "./ui/button"
import { Home, LayoutDashboard, MoonStar, Sun } from "lucide-react"

const Sidebar = () => {
    const router = useRouter();
    const pathname = usePathname();

    const handleHome = () => {
        router.replace('/')    
    }
    const handleDashboard = () => {
        router.replace('/dashboard')
    }
    const handleColor = () => {
        if(typeof window !== 'undefined'){
            const htmlElement = document.querySelector('html') as HTMLElement;
            if (htmlElement) {
                if (htmlElement.classList.contains('dark')) {
                    htmlElement.classList.remove('dark');
                } else {
                    htmlElement.classList.add('dark');
                }
            }
        }
    }
    return (
        <div className="flex flex-col space-y-2">
            {pathname !== '/' ? (
                <Button variant="ghost" className="active:scale-95" onClick={handleHome}>
                    <Home size={20} />
                </Button>
            ) : (
                <Button variant="ghost" className="active:scale-95" onClick={handleDashboard}>
                    <LayoutDashboard size={20} />
                </Button>
            )}
            <Button variant="ghost" className="active:scale-95" onClick={handleColor}>
                <Sun size={20} className="hidden dark:flex"/>
                <MoonStar size={20} className="dark:hidden" />
            </Button>
        </div>
    )
}

export default Sidebar