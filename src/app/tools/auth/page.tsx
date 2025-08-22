import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LogIn, UserPlus } from "lucide-react";
import Link from "next/link";

export default function AuthToolPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20 flex justify-center">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Authentication</CardTitle>
          <CardDescription>
            Create an account to save your preferences or log in to access your profile.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button asChild size="lg">
            <Link href="/login">
              <LogIn className="mr-2" />
              Login
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/register">
              <UserPlus className="mr-2" />
              Register
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}