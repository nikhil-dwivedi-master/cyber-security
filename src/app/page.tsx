
"use client";

import { useContext } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { ShieldCheck, Lock, Lightbulb, Bot, Wifi, Save, Settings, Router, MailWarning, DownloadCloud, Fingerprint, KeyRound, Smartphone, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Marquee } from '@/components/marquee';
import { CursorContext, CursorType } from '@/context/cursor-context';

const features: {
  icon: JSX.Element;
  title: string;
  description: string;
  link: string;
  cta: string;
  cursorType: CursorType;
}[] = [
  {
    icon: <Lock className="h-8 w-8 text-primary" />,
    title: 'Password Checker',
    description: 'Test the strength of your passwords and get tips to make them stronger.',
    link: '/tools/password-checker',
    cta: 'Check a password',
    cursorType: 'lock',
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: 'Security Tips',
    description: 'Get random, actionable tips to improve your online security habits.',
    link: '/tools/security-tips',
    cta: 'Get a tip',
    cursorType: 'lightbulb',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Personalized Advice',
    description: 'Receive custom cybersecurity advice based on your online behavior.',
    link: '/tools/personalized-advice',
    cta: 'Get advice',
    cursorType: 'bot',
  },
];

const marqueeItems = [
  { icon: <ShieldCheck />, text: 'Enable 2FA Everywhere' },
  { icon: <Lock />, text: 'Use Strong, Unique Passwords' },
  { icon: <MailWarning />, text: 'Beware of Phishing Emails' },
  { icon: <DownloadCloud />, text: 'Keep Your Software Updated' },
  { icon: <Wifi />, text: 'Use a VPN on Public Wi-Fi' },
  { icon: <Save />, text: 'Regularly Backup Your Data' },
  { icon: <Settings />, text: 'Review Privacy Settings' },
  { icon: <Router />, text: 'Secure Your Home Network' },
];

const marqueeItems2 = [
    { icon: <Fingerprint />, text: 'Use Biometric Locks' },
    { icon: <KeyRound />, text: 'Use a Password Manager' },
    { icon: <Smartphone />, text: 'Be Wary of Public Chargers' },
    { icon: <ShieldAlert />, text: 'Recognize Social Engineering' },
    { icon: <Lock />, text: 'Lock Your Devices' },
    { icon: <Wifi />, text: 'Avoid Open Wi-Fi for Sensitive Tasks' },
    { icon: <DownloadCloud />, text: 'Download from Official Stores' },
    { icon: <Settings />, text: 'Manage App Permissions' },
];


export default function Home() {
  const { setCursorType } = useContext(CursorContext);

  return (
    <div className="flex flex-col items-center">
      <section className="w-full relative">
        <div className="absolute inset-0 overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-20"
                src="https://static.videezy.com/system/resources/previews/000/044/225/original/4k-abstract-futuristic-technology-background-with-hexagon-grid.mp4"
                data-ai-hint="cybersecurity network"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
        <div className="container mx-auto text-center px-4 py-24 md:py-40 relative">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4 animate-fade-in-up">
            Navigate the Digital World Safely
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            CyberSafe Navigator provides you with the tools and knowledge to protect yourself from online threats.
          </p>
          <div className="flex justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <Button asChild size="lg">
              <Link href="/tools">Explore Tools</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-8 bg-secondary/50 border-y">
        <Marquee items={marqueeItems} />
        <div className="h-4"></div>
        <Marquee items={marqueeItems2} direction='right' />
      </section>

      <section id="features" className="w-full py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Features</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Essential tools to secure your digital life. We provide simple, effective solutions to complex cybersecurity challenges.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="flex flex-col text-center items-center p-6 border-2 border-transparent hover:border-primary hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-card hover:bg-secondary/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
                onMouseEnter={() => setCursorType(feature.cursorType)}
                onMouseLeave={() => setCursorType('default')}
              >
                <CardHeader className="items-center">
                  <div className="p-4 bg-primary/10 rounded-full">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline mt-4 text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
                <CardFooter>
                   <Button asChild variant="secondary" className="mt-4">
                    <Link href={feature.link}>{feature.cta} &rarr;</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-28 bg-secondary">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="pr-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <ShieldCheck className="h-12 w-12 text-primary mb-4" />
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Your Trusted Security Partner</h2>
                <p className="text-muted-foreground mt-4 text-lg">
                    At CyberSafe Navigator, we're committed to providing you with reliable and easy-to-use tools. Our platform is built on a foundation of expert knowledge and cutting-edge technology to ensure you're always one step ahead of potential threats.
                </p>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/about">Meet The Team</Link>
                </Button>
            </div>
            <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <Image
                    src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Security professional at work"
                    width={500}
                    height={500}
                    className="rounded-full shadow-2xl aspect-square object-cover"
                    data-ai-hint="security professional"
                />
            </div>
        </div>
      </section>
    </div>
  );
}
