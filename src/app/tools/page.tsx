import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, Lightbulb, Bot, ArrowRight, UserCheck } from 'lucide-react';
import Link from 'next/link';

const tools = [
  {
    icon: <Lock className="h-10 w-10 text-primary" />,
    title: 'Password Checker',
    description: 'Evaluate the strength of your passwords and learn how to create more secure ones. A strong password is your first line of defense.',
    link: '/tools/password-checker',
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-primary" />,
    title: 'Security Tips Generator',
    description: 'Get quick, practical, and easy-to-understand tips to enhance your daily digital safety. Knowledge is power in cybersecurity.',
    link: '/tools/security-tips',
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'Personalized AI Advisor',
    description: 'Our AI-powered tool analyzes your online habits to provide tailored cybersecurity advice, helping you address your specific vulnerabilities.',
    link: '/tools/personalized-advice',
  },
  {
    icon: <UserCheck className="h-10 w-10 text-primary" />,
    title: 'Authentication',
    description: 'Secure your account and manage your login sessions. Start by creating an account or logging in.',
    link: '/tools/auth',
  },
];

export default function ToolsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20 animate-fade-in-up">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Our Security Suite</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          A collection of powerful, user-friendly tools designed to protect and empower you in the digital world.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        {tools.map((tool, index) => (
          <Card 
            key={tool.title} 
            className="flex flex-col bg-card hover:bg-secondary/50 transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <CardHeader className="items-center text-center">
              <div className="p-4 bg-primary/10 rounded-full my-4">
                {tool.icon}
              </div>
              <CardTitle className="font-headline mt-4 text-2xl">{tool.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription className="text-center">{tool.description}</CardDescription>
            </CardContent>
            <CardFooter className="justify-center pt-4">
              <Button asChild>
                <Link href={tool.link}>
                  Launch Tool <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
