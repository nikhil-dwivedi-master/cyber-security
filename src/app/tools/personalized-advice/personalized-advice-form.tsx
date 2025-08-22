"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { getPersonalizedAdvice } from "./actions";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb, Bot } from "lucide-react";

const formSchema = z.object({
  profile: z.string().min(30, {
    message: "Please provide at least 30 characters about your online habits for a good recommendation.",
  }).max(500, {
    message: "Profile must not be longer than 500 characters."
  }),
});

export function PersonalizedAdviceForm() {
  const { toast } = useToast();
  const [advice, setAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      profile: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAdvice(null);
    try {
      const result = await getPersonalizedAdvice(values);
      if (result.advice) {
        setAdvice(result.advice);
      } else {
        throw new Error("Failed to get advice.");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem with our AI advisor. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <CardContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="profile"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg font-semibold flex items-center gap-2">
                    <Lightbulb className="h-5 w-5"/>
                    Your Online Profile
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., I'm a student who uses social media a lot, does online shopping, and uses public Wi-Fi at cafes. I'm worried about my accounts being hacked."
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                    The more details you provide, the better the advice. We don't store this information.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Analyzing..." : "Get My Advice"}
          </Button>
        </form>
      </Form>

      {(isLoading || advice) && (
        <div className="mt-8">
            <h3 className="font-headline text-2xl mb-4 flex items-center gap-2">
                <Bot className="h-6 w-6 text-primary" />
                Your Personalized Advice
            </h3>
            <Card className="bg-secondary p-6">
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                ) : (
                    <p className="whitespace-pre-wrap font-body">{advice}</p>
                )}
            </Card>
        </div>
      )}
    </CardContent>
  );
}
