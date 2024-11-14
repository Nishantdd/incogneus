import { ScrollArea } from "./ui/scroll-area";
import { Skeleton } from "./ui/skeleton";

const SuggestedMessageSkeleton = () => {
    return (
        <ScrollArea className="h-auto w-2/3 rounded-md border">
            <div className="p-4">
                <h4 className="mb-8 text-xl font-medium leading-none">
                    Suggested Messages
                </h4>
                <div className="flex flex-col justify-center items-center">
                    {[...Array(3)].map((_, index) => {
                        return (
                            <div key={index} className="w-full flex flex-col items-center py-3">
                                <Skeleton className="h-4 w-3/4 mb-4" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </ScrollArea>
    );
};

export default SuggestedMessageSkeleton;