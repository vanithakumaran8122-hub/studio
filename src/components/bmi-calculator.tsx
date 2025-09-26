"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { getHealthRecommendationsAction } from "@/app/actions";
import { BmiCategoryIcon } from "./bmi-category-icon";
import { Skeleton } from "./ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  height: z.coerce.number().positive("Height must be positive.").min(50, "Height must be at least 50 cm.").max(250, "Height cannot exceed 250 cm."),
  weight: z.coerce.number().positive("Weight must be positive.").min(20, "Weight must be at least 20 kg.").max(300, "Weight cannot exceed 300 kg."),
});

type BmiResult = {
  bmi: number;
  category: "Underweight" | "Normal weight" | "Overweight" | "Obese";
  color: string;
};

export function BmiCalculator() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<BmiResult | null>(null);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      height: 175,
      weight: 70,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    setRecommendations(null);

    startTransition(async () => {
      const heightInMeters = values.height / 100;
      const bmi = values.weight / (heightInMeters * heightInMeters);

      let category: BmiResult["category"];
      let color: string;

      if (bmi < 18.5) {
        category = "Underweight";
        color = "text-chart-4";
      } else if (bmi >= 18.5 && bmi < 25) {
        category = "Normal weight";
        color = "text-chart-2";
      } else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
        color = "text-chart-1";
      } else {
        category = "Obese";
        color = "text-destructive";
      }

      setResult({
        bmi: parseFloat(bmi.toFixed(1)),
        category,
        color,
      });

      try {
        const res = await getHealthRecommendationsAction({ bmiCategory: category });
        if (res.error) {
            throw new Error(res.error);
        }
        if (res.recommendations) {
          setRecommendations(res.recommendations);
        } else {
            throw new Error("Failed to get recommendations.");
        }
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "An Error Occurred",
          description: "Could not fetch health recommendations. Please try again later.",
        });
        setRecommendations(null);
      }
    });
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-lg rounded-xl overflow-hidden">
        <CardHeader>
          <CardTitle className="font-headline text-xl">BMI Calculator</CardTitle>
          <CardDescription>
            Enter your height and weight below.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="height"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Height (cm)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g. 175" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight (kg)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g. 70" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Calculate & Get Advice
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {(isPending || result) && (
        <Card className="shadow-lg rounded-xl animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
          <CardHeader>
            <CardTitle className="font-headline text-xl">Your Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isPending && !result ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            ) : result && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-3 sm:space-y-0">
                <BmiCategoryIcon category={result.category} className={result.color} />
                <div className="text-center sm:text-left">
                  <p className="text-muted-foreground">Your BMI</p>
                  <p className="text-4xl font-bold font-headline">{result.bmi}</p>
                  <p className={`font-semibold text-lg ${result.color}`}>{result.category}</p>
                </div>
              </div>
            )}
            
            <Separator />
            
            <div>
              <h3 className="text-lg font-semibold font-headline mb-2">Personalized Recommendations</h3>
              {isPending ? (
                 <div className="space-y-2 pt-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                 </div>
              ) : recommendations ? (
                <div className="prose prose-sm text-muted-foreground max-w-none whitespace-pre-wrap">{recommendations}</div>
              ) : (
                <p className="text-muted-foreground">No recommendations available at this time.</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
