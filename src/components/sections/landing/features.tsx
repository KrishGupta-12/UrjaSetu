import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet, TrendingUp, Zap } from 'lucide-react';

const features = [
  {
    icon: <Wallet className="h-8 w-8 text-secondary" />,
    title: 'Own a Piece of the Sun',
    description: 'Purchase digital tokens representing ownership in real-world solar farms. Your investment directly supports green energy production.',
  },
  {
    icon: <Zap className="h-8 w-8 text-secondary" />,
    title: 'Earn Passive Rewards',
    description: 'Receive monthly credits based on the energy your solar farm generates. Watch your impact and earnings grow over time.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-secondary" />,
    title: 'Trade on an Open Market',
    description: 'Our platform provides a secure and transparent marketplace to buy and sell solar tokens, giving you liquidity and control.',
  },
];

export function Features() {
  return (
    <section id="features" className="container py-20 sm:py-28 scroll-mt-20">
      <div className="text-center mb-12">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">A Simple, Powerful Way to Participate</h2>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Invest in solar, earn rewards, and trade on an open market.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <Card key={index} className="text-center p-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto bg-accent/20 p-4 rounded-full w-fit">
                {feature.icon}
              </div>
              <CardTitle className="font-headline mt-4">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
