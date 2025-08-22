import { PersonalizedAdviceForm } from "./personalized-advice-form";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function PersonalizedAdvicePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
        <Card className="max-w-4xl mx-auto shadow-lg animate-fade-in-up">
            <CardHeader className="text-center items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Bot className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl md:text-4xl">Personalized AI Advisor</CardTitle>
                <CardDescription className="text-lg mt-2 max-w-2xl mx-auto">
                    Tell us a bit about your online habits, and our AI will provide cybersecurity advice tailored just for you. Your privacy is important; we don't store your data.
                </CardDescription>
            </CardHeader>
            <PersonalizedAdviceForm />
        </Card>
    </div>
  );
}
