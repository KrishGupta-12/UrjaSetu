import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function ForumPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Community Forum</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Discuss sustainability, solar initiatives, and the future of energy with fellow investors.
        </p>
      </div>
      
      <Card className="rounded-2xl shadow-lg">
        <CardHeader>
            <CardTitle>Coming Soon!</CardTitle>
            <CardDescription>This feature is currently under development.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center py-20">
            <MessageSquare className="w-24 h-24 text-muted-foreground/50 mb-4" />
            <h3 className="font-headline text-xl font-semibold">The conversation is about to begin.</h3>
            <p className="text-muted-foreground max-w-md">Our community forum will be a place for you to connect, learn, and share your passion for renewable energy. Stay tuned!</p>
        </CardContent>
      </Card>
    </div>
  );
}
