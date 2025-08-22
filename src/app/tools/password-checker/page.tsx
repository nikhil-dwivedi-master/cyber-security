"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle } from 'lucide-react';

const strengthLevels = {
  0: { text: 'Very Weak', color: 'bg-red-500' },
  1: { text: 'Weak', color: 'bg-orange-500' },
  2: { text: 'Medium', color: 'bg-yellow-500' },
  3: { text: 'Strong', color: 'bg-green-500' },
  4: { text: 'Very Strong', color: 'bg-emerald-500' },
};

export default function PasswordCheckerPage() {
  const [password, setPassword] = useState('');

  const { strength, checks } = useMemo(() => {
    let currentStrength = 0;
    const newChecks = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
    };

    if (newChecks.length) currentStrength++;
    if (newChecks.lowercase && newChecks.uppercase) currentStrength++;
    if (newChecks.number) currentStrength++;
    if (newChecks.special) currentStrength++;
    
    // Bonus for length
    if (password.length > 12 && currentStrength > 1) {
        // Can't go over max strength
        if (currentStrength < 4) currentStrength = 4;
    }


    return { strength: currentStrength, checks: newChecks };
  }, [password]);

  const strengthInfo = strengthLevels[strength as keyof typeof strengthLevels] || strengthLevels[0];
  const progressValue = password ? ((strength + 1) / 5) * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 flex justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Password Strength Checker</CardTitle>
          <CardDescription>Enter a password to check its strength.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Input
            type="text"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="text-lg p-6"
            aria-label="Password input"
          />
          {password && (
            <div>
              <Progress value={progressValue} className="h-3 [&>div]:bg-none" style={{ background: 'hsl(var(--muted))' }}>
                 <div className={`h-3 ${strengthInfo.color}`} style={{ width: `${progressValue}%`, transition: 'width 0.3s ease-in-out' }} />
              </Progress>
              <p className="text-center mt-2 font-medium" style={{ color: `var(--${strengthInfo.color.replace('bg-','').replace('-500','')})` }}>
                Strength: {strengthInfo.text}
              </p>
            </div>
          )}
          {password && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-4 p-4 bg-secondary rounded-md">
              <Requirement text="At least 8 characters" met={checks.length} />
              <Requirement text="Contains lowercase letters (a-z)" met={checks.lowercase} />
              <Requirement text="Contains uppercase letters (A-Z)" met={checks.uppercase} />
              <Requirement text="Contains numbers (0-9)" met={checks.number} />
              <Requirement text="Contains special characters (!@#...)" met={checks.special} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Requirement({ text, met }: { text: string, met: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {met ? (
        <CheckCircle className="h-5 w-5 text-green-500" />
      ) : (
        <XCircle className="h-5 w-5 text-muted-foreground" />
      )}
      <span className={met ? 'text-foreground' : 'text-muted-foreground'}>{text}</span>
    </div>
  );
}
