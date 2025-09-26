import { BmiCalculator } from '@/components/bmi-calculator';
import { HeartPulse } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-md mx-auto">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="mb-4 flex items-center justify-center rounded-full bg-primary/20 p-3 text-primary">
            <HeartPulse className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground">
            Body Balance
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-sm">
            Discover your Body Mass Index and receive AI-powered health insights to guide you on your wellness journey.
          </p>
        </div>
        <BmiCalculator />
      </div>
    </main>
  );
}
