import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Priya S.",
        role: "Early Adopter",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
        testimonial: "UrjaSetu made it incredibly easy to invest in solar. I love watching my impact grow and earning rewards every month. It feels great to be part of the solution!"
    },
    {
        name: "Rohan M.",
        role: "Green Investor",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d",
        testimonial: "The platform is so transparent. I can see exactly how much energy my chosen farms are producing. It's a trustworthy and innovative way to invest in renewables."
    }
]

const stats = [
    { value: "1,200+", label: "Happy Investors" },
    { value: "5 GWh", label: "Energy Generated" },
    { value: "Backed by", label: "Govt. of India Schemes" }
]

export function Testimonials() {
    return (
        <section className="bg-muted py-20 sm:py-28">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Trusted by a Growing Community</h2>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Hear from our users who are powering a greener tomorrow.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {testimonials.map(item => (
                        <Card key={item.name} className="p-6 rounded-2xl shadow-lg">
                            <CardContent className="p-0">
                                <div className="flex items-center gap-4 mb-4">
                                    <Avatar>
                                        <AvatarImage src={item.avatar} alt={item.name} />
                                        <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-sm text-muted-foreground">{item.role}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />)}
                                </div>
                                <p className="text-foreground/80">"{item.testimonial}"</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {stats.map(stat => (
                        <div key={stat.label}>
                            <p className="text-4xl font-bold text-primary">{stat.value}</p>
                            <p className="text-muted-foreground mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}
