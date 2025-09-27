import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Lightbulb, Rocket, Users } from "lucide-react";

const teamMembers = [
  {
    name: "Krish Gupta",
    role: "Founder & CEO",
    avatar: "https://i.pravatar.cc/150?u=krish",
    bio: "A renewable energy enthusiast with a background in finance, Krish founded UrjaSetu to bridge the gap between green energy projects and everyday investors."
  },
  {
    name: "Shreyansh Mall",
    role: "Head of Technology",
    avatar: "https://i.pravatar.cc/150?u=shreyansh",
    bio: "Shreyansh is the architect behind our secure and scalable platform. He is passionate about using technology to create a positive environmental impact."
  },
  {
    name: "Aman Sagar",
    role: "Head of Operations",
    avatar: "https://i.pravatar.cc/150?u=aman",
    bio: "Aman ensures the smooth operation of our partner farms and the transparent distribution of rewards to our investors."
  },
];


export default function AboutPage() {
    return (
        <div className="bg-background text-foreground">
            <section className="container py-20 text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Powering a Sustainable Tomorrow, Together</h1>
                <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                    UrjaSetu is more than an investment platform; it's a movement. We are dedicated to democratizing access to renewable energy, making it possible for anyone to support and benefit from the transition to a cleaner future.
                </p>
            </section>

            <section className="container pb-20">
                 <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwwfHx8fDE3NTg5NzQwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="UrjaSetu Team collaborating"
                        fill
                        className="object-cover"
                        data-ai-hint="team collaboration"
                    />
                 </div>
            </section>

            <section className="bg-muted py-20">
                <div className="container grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="font-headline text-3xl font-bold">Our Story</h2>
                        <p className="mt-4 text-muted-foreground">
                            UrjaSetu was born from a simple yet powerful idea: what if everyone could own a piece of a solar farm? We saw a world where large-scale green energy projects were inaccessible to the average person, and we knew there had to be a better way.
                        </p>
                        <p className="mt-4 text-muted-foreground">
                            We brought together a team of experts in technology, finance, and renewable energy to build a platform that breaks down these barriers. By tokenizing solar assets, we've created a transparent, secure, and rewarding system that connects investors directly with clean energy projects.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <Lightbulb className="w-8 h-8 text-primary mt-1" />
                            <div>
                                <h3 className="font-bold">Our Mission</h3>
                                <p className="text-sm text-muted-foreground">To empower individuals to accelerate the world's transition to renewable energy through accessible and rewarding investments.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Rocket className="w-8 h-8 text-primary mt-1" />
                            <div>
                                <h3 className="font-bold">Our Vision</h3>
                                <p className="text-sm text-muted-foreground">To create a future where every watt of energy is clean, and every person has the opportunity to be part of the green revolution.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="container py-20">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet the Team</h2>
                    <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                        We are a passionate team of innovators and problem-solvers dedicated to our mission.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map(member => (
                        <Card key={member.name} className="text-center rounded-2xl shadow-lg">
                            <CardContent className="p-6">
                                <Avatar className="w-24 h-24 mx-auto mb-4">
                                    <AvatarImage src={member.avatar} alt={member.name} />
                                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                                <p className="text-primary font-semibold text-sm">{member.role}</p>
                                <p className="text-muted-foreground mt-2 text-sm">{member.bio}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
