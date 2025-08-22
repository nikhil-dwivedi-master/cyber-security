"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, RotateCw } from 'lucide-react';

const tips = [
  "Use a password manager to create and store unique, complex passwords for every account.",
  "Enable Two-Factor Authentication (2FA) on all your important accounts like email, banking, and social media.",
  "Be skeptical of unsolicited emails, messages, or calls asking for personal information. Verify the source independently.",
  "Keep your software, operating system, and web browsers updated to protect against the latest vulnerabilities.",
  "Regularly back up your important files to an external drive or a secure cloud service.",
  "Use a VPN (Virtual Private Network) on public Wi-Fi to encrypt your internet connection.",
  "Review and adjust the privacy settings on your social media accounts to control who sees your information.",
  "Be cautious about what you share online. Information posted can be permanent and used against you.",
  "Cover your webcam when not in use to prevent unauthorized access.",
  "Secure your home Wi-Fi network with a strong password and use WPA3 or WPA2 encryption."
];

export default function SecurityTipsPage() {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const generateNewTip = () => {
    setIsFading(true);
    setTimeout(() => {
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * tips.length);
      } while (newIndex === currentTipIndex);
      setCurrentTipIndex(newIndex);
      setIsFading(false);
    }, 300);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 flex justify-center">
      <Card className="w-full max-w-2xl shadow-lg animate-fade-in-up">
        <CardHeader className="text-center items-center">
            <div className="p-4 bg-primary/10 rounded-full mb-4">
                <Lightbulb className="h-12 w-12 text-primary"/>
            </div>
          <CardTitle className="font-headline text-3xl md:text-4xl">Security Tips Generator</CardTitle>
          <CardDescription>Get a new tip to boost your digital safety.</CardDescription>
        </CardHeader>
        <CardContent className="text-center min-h-[150px] flex items-center justify-center p-8">
          <p className={`text-lg md:text-xl font-medium transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
            &ldquo;{tips[currentTipIndex]}&rdquo;
          </p>
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={generateNewTip} size="lg">
            <RotateCw className="mr-2 h-4 w-4" />
            Generate New Tip
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
