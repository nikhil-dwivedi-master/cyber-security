import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';

const teamMembers = [
  { name: 'Nikhil Dwivedi', role: 'Founder & CEO', avatar: 'https://plus.unsplash.com/premium_photo-1682096252599-e8536cd97d2b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'CEO' },
  { name: 'Swaproop', role: 'Lead Security Analyst', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'professional man' },
  { name: 'Yashwanth K R', role: 'Head of AI Development', avatar: 'https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D', hint: 'tech expert' },
  { name: 'Hemanth R', role: 'UX/UI Designer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D', hint: 'creative designer' },
];

export default function AboutPage() {
  return (
    <div className="bg-background animate-fade-in-up">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">About CyberSafe Navigator</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Empowering individuals and organizations to navigate the digital world with confidence and security.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 mt-16 items-center">
          <div className="flex justify-center">
            <Image 
              src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3liZXIlMjBzYWZldHl8ZW58MHx8MHx8fDA%3D"
              alt="Our Mission"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              data-ai-hint="diverse team working"
            />
          </div>
          <div>
            <h2 className="font-headline text-3xl font-semibold mb-4 text-primary">Our Mission</h2>
            <p className="text-muted-foreground text-lg mb-6">
              In an increasingly connected world, cybersecurity is no longer a concern for just corporations and governments. It's a daily reality for everyone. Our mission is to demystify cybersecurity, making it accessible, understandable, and actionable for all. We believe that with the right tools and knowledge, everyone can protect their digital identity and assets.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 mt-24 items-center">
           <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl font-semibold mb-4 text-primary">Our Vision</h2>
            <p className="text-muted-foreground text-lg">
              We envision a future where digital safety is second nature. A world where users are not just aware of threats but are equipped to proactively defend against them. CyberSafe Navigator aims to be the leading platform in this new era of personal digital defense, constantly innovating to stay ahead of emerging threats and provide peace of mind to our users.
            </p>
          </div>
          <div className="flex justify-center order-1 md:order-2">
            <Image 
              src="https://images.unsplash.com/photo-1655036387197-566206c80980?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y3liZXIlMjBzYWZldHl8ZW58MHx8MHx8fDA%3D"
              alt="Our Vision"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              data-ai-hint="glowing data visualization"
            />
          </div>
        </div>

      </div>
      
      <div className="mt-20 md:mt-28 py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet the Team</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">The experts dedicated to your digital safety. We're a passionate group of developers, designers, and security analysts.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {teamMembers.map((member, index) => (
              <Card 
                key={member.name} 
                className="text-center border-0 bg-transparent shadow-none hover:bg-card transition-all group duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader className="items-center">
                  <Avatar className="w-32 h-32 mb-4 border-4 border-transparent group-hover:border-primary transition-colors">
                    <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.hint} />
                    <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-primary font-semibold">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
