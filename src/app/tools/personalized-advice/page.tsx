import { PersonalizedAdviceForm } from "./personalized-advice-form";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function PersonalizedAdvicePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
        <Card className="max-w-4xl mx-auto">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl md:text-4xl">Personalized AI Advisor</CardTitle>
                <CardDescription className="text-lg mt-2">
                    Tell us a bit about your online habits, and our AI will provide cybersecurity advice tailored just for you.
                </CardDescription>
            </CardHeader>
            <PersonalizedAdviceForm />
        </Card>
    </div>
  );
}
