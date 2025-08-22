"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Send } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
})

export default function ContactPage() {
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you shortly.",
    })
    form.reset()
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 animate-fade-in-up">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Get In Touch</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Have a question, feedback, or need support? We'd love to hear from you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-16 items-start">
        <div className="space-y-8">
            <h2 className="font-headline text-3xl font-semibold">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <div className="p-3 bg-primary/10 rounded-full text-primary"><Mail className="h-6 w-6" /></div>
                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-muted-foreground">Drop us a line anytime.</p>
                  <a href="mailto:contact@cybersafenavigator.com" className="text-primary hover:underline">contact@cybersafenavigator.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <div className="p-3 bg-primary/10 rounded-full text-primary"><Phone className="h-6 w-6" /></div>
                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-muted-foreground">Mon-Fri from 9am to 5pm.</p>
                  <a href="tel:1234567890" className="text-primary hover:underline">(123) 456-7890</a>
                </div>
              </div>
              <div className="flex items-start gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <div className="p-3 bg-primary/10 rounded-full text-primary"><MapPin className="h-6 w-6" /></div>
                <div>
                  <h3 className="font-semibold text-lg">Office</h3>
                  <p className="text-muted-foreground">123 Security Lane, Tech City, 12345</p>
                  <a href="#" className="text-primary hover:underline">Get Directions</a>
                </div>
              </div>
            </div>
        </div>
        <Card className="shadow-lg animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Send us a message</CardTitle>
            <CardDescription>Fill out the form and we'll be in touch as soon as possible.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input placeholder="Your Name" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl><Input placeholder="your.email@example.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Message</FormLabel>
                      <FormControl><Textarea placeholder="How can we help you?" className="min-h-[120px]" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                )} />
                <Button type="submit" className="w-full" size="lg">
                  <Send className="mr-2 h-4 w-4" /> Send Message
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
