import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';

export async function POST(request: Request){
    try {
        const prompt = "Create a lsit of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoidi personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started?||If you could have dinner with any historical figure, who would it be?||What's a simple thing that makes you happy?'. Ensure that questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment."

        const { text } = await generateText({
            model: groq('llama-3.1-8b-instant'),
            prompt
        });

        return Response.json({
            status: 200,
            success: true,
            questions: text
        })
    } catch (err) {
        console.log("An unexpected error occured while fetching ai response: ", err);
        return Response.json({
            status: 500,
            success: false,
            message: "Error occured while fetching groq responses"
        })
    }
}