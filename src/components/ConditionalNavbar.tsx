'use client'
import Navbar from "./Navbar";
import { usePathname } from "next/navigation";

const ConditionalNavbar = () => {
    const pathname = usePathname();
    return pathname !== '/' ? null : <Navbar />
}

export default ConditionalNavbar