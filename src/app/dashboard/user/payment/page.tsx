import { OrderSummary } from '@/components/payment/order-summary';
import { PaymentOptions } from '@/components/payment/payment-options';
import { getFarmById } from '@/services/farmService';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function PaymentPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }
  
  const farmId = searchParams?.farmId as string;
  const tokens = searchParams?.tokens ? parseInt(searchParams.tokens as string) : 1;
  
  if(!farmId || !tokens) {
    redirect('/dashboard/user/buy');
  }

  const farm = await getFarmById(farmId);

  if (!farm) {
    return (
      <div className="container py-12 text-center">
        <h1 className="font-headline text-2xl font-bold">Farm not found</h1>
        <p className="text-muted-foreground">The selected farm could not be found. Please go back and try again.</p>
      </div>
    );
  }

  const totalCost = tokens * farm.pricePerToken;

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Complete Your Investment</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          You're just one step away from owning a piece of a solar farm.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        <OrderSummary farm={farm} tokens={tokens} totalCost={totalCost} />
        <PaymentOptions userId={user.uid} farmId={farm.id} tokens={tokens} />
      </div>
    </div>
  );
}
