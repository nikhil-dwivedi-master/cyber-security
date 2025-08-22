import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Shield, Lock, Lightbulb, Bot } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Lock className="h-10 w-10 text-primary" />,
    title: 'Password Checker',
    description: 'Test the strength of your passwords and get tips to make them stronger.',
    link: '/tools/password-checker',
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-primary" />,
    title: 'Security Tips Generator',
    description: 'Get random, actionable tips to improve your online security habits.',
    link: '/tools/security-tips',
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'Personalized Advice',
    description: 'Receive custom cybersecurity advice based on your online behavior.',
    link: '/tools/personalized-advice',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-secondary py-20 md:py-32">
        <div className="container mx-auto text-center px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            Stay Safe in the Digital World
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            CyberSafe Navigator provides you with the tools and knowledge to protect yourself from online threats.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/tools">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="w-full py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Features</h2>
            <p className="text-muted-foreground mt-2">Essential tools to secure your digital life.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="flex flex-col text-center items-center p-6 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="items-center">
                  {feature.icon}
                  <CardTitle className="font-headline mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
                <div className="mt-auto">
                   <Button asChild variant="ghost">
                    <Link href={feature.link}>Try it now</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
