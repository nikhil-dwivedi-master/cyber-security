import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';

const teamMembers = [
  { name: 'Alice Johnson', role: 'Founder & CEO', avatar: 'https://placehold.co/100x100.png' },
  { name: 'Bob Williams', role: 'Lead Security Analyst', avatar: 'https://placehold.co/100x100.png' },
  { name: 'Charlie Brown', role: 'Head of AI Development', avatar: 'https://placehold.co/100x100.png' },
  { name: 'Diana Miller', role: 'UX/UI Designer', avatar: 'https://placehold.co/100x100.png' },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">About CyberSafe Navigator</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Empowering individuals and organizations to navigate the digital world with confidence and security.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-16 items-center">
        <div>
          <h2 className="font-headline text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="text-muted-foreground mb-6">
            In an increasingly connected world, cybersecurity is no longer a concern for just corporations and governments. It's a daily reality for everyone. Our mission is to demystify cybersecurity, making it accessible, understandable, and actionable for all. We believe that with the right tools and knowledge, everyone can protect their digital identity and assets.
          </p>
          <h2 className="font-headline text-3xl font-semibold mb-4">Our Vision</h2>
          <p className="text-muted-foreground">
            We envision a future where digital safety is second nature. A world where users are not just aware of threats but are equipped to proactively defend against them. CyberSafe Navigator aims to be the leading platform in this new era of personal digital defense, constantly innovating to stay ahead of emerging threats and provide peace of mind to our users.
          </p>
        </div>
        <div className="flex justify-center">
          <Image 
            src="https://placehold.co/600x400.png"
            alt="Cyber security concept"
            width={600}
            height={400}
            className="rounded-lg shadow-xl"
            data-ai-hint="cyber security"
          />
        </div>
      </div>

      <div className="mt-20 md:mt-28">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet the Team</h2>
          <p className="mt-2 text-muted-foreground">The experts dedicated to your digital safety.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center">
              <CardHeader className="items-center">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="person portrait" />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-primary">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
