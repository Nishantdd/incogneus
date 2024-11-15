import AutoplayCarousel from "@/components/AutoplayCarousel";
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
            <AutoplayCarousel messages={messages} />
        </main>
        <footer className="text-center p-4 md:p-6">
        © 2024 Incogneus. All rights reserved.
        </footer>
        </>
    )
}

export default Home