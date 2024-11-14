'use client'
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import messages from "@/data/messages.json";

const Home = () => {
    return (
        <>
        <main className="flex-grow flex flex-col items-center justify-center px-4 md:px-24 py-20">
            <section className='text-center mb-16 md:mb-20'>
                <h1 className='text-3xl md:text-5xl font-bold'>
                    Dive into the world of Anonymous Feedbacks
                </h1>
                <p className='mt-3 md:mt-4 text-base md:text-lg'>Explore Incogneus - Where your identity remains a secret.</p>
            </section>
            <Carousel className="w-full max-w-xs md:max-w-96" plugins={[
                Autoplay({
                    delay: 3000,
                })
            ]}>
                <CarouselContent>
                    {
                        messages.map((message, index) => (
                            <CarouselItem key={index}>
                                <div className="p-1">
                                    <Card>
                                        <CardHeader>
                                            {message.title}
                                        </CardHeader>
                                        <CardContent className="flex items-center justify-center p-6 mb-4">
                                            <span className="text-lg font-semibold">{message.content}</span>
                                        </CardContent>
                                        <CardFooter>
                                            {message.received}
                                        </CardFooter>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))
                    }
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </main>
        <footer className="text-center p-4 md:p-6">
        © 2024 Incogneus. All rights reserved.
        </footer>
        </>
    )
}

export default Home