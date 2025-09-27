import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet, BarChart, Gift } from 'lucide-react';

const steps = [
    {
        icon: <Wallet className="h-10 w-10 text-primary" />,
        title: "1. Buy Tokens",
        description: "Browse our marketplace of solar farms and purchase tokens. Each token represents a share in a real-world solar energy project."
    },
    {
        icon: <BarChart className="h-10 w-10 text-primary" />,
        title: "2. Track Energy",
        description: "Monitor the energy your farms generate in real-time through your personalized dashboard. See your direct impact on clean energy production."
    },
    {
        icon: <Gift className="h-10 w-10 text-primary" />,
        title: "3. Earn Credits",
        description: "Receive monthly credits based on the farm's energy sales. Your earnings are automatically distributed to your account."
    }
]


export function HowItWorks() {
  return (
    <section className="bg-muted py-20 sm:py-28">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Simple, Transparent, Rewarding</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                Investing in solar energy has never been easier. Follow three simple steps to start building your green portfolio.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
                <Card key={step.title} className="text-center p-6 rounded-2xl shadow-lg border-transparent hover:border-primary transition-colors duration-300">
                   <CardHeader className="items-center">
                        <div className="p-4 bg-primary/10 rounded-full">
                            {step.icon}
                        </div>
                        <CardTitle className="font-headline mt-4">{step.title}</CardTitle>
                   </CardHeader>
                   <CardContent>
                       <p className="text-muted-foreground">{step.description}</p>
                   </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
