'use client'
import React, { ReactNode, useEffect, useState } from 'react'

const ThemeProvider = ({children}: {children: ReactNode}) => {
    const [color, setColor] = useState('dark');
    useEffect(() => {
        setColor(localStorage.getItem('color') || 'dark')
    }, [])
    
    return (
        <html lang="en" className={color}>
            {children}
        </html>
    )
}

export default ThemeProvider