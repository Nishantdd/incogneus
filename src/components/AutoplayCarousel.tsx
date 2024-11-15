"use client"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

type message = {
    title: string;
    content: string;
    received: string;
}

const AutoplayCarousel = ({messages}: {messages: message[]}) => {
    return (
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
    )
}

export default AutoplayCarousel