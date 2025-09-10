"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  recommendVilla,
  type RecommendVillaInput,
  type RecommendVillaOutput,
} from "@/ai/flows/ai-powered-villa-recommendation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { VillaCard } from "../villa-card";
import { villas } from "@/lib/data";
import { Loader2, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

const formSchema = z.object({
  searchHistory: z.string().min(1, "Please provide some search history."),
  preferences: z.string().min(1, "Please describe your preferences."),
  specifiedNeeds: z.string().min(1, "Please list your specific needs."),
});

export function AIRecommender() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendVillaOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      searchHistory: "",
      preferences: "",
      specifiedNeeds: "",
    },
  });

  const onSubmit: SubmitHandler<RecommendVillaInput> = async (data) => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await recommendVilla(data);
      setRecommendation(result);
    } catch (error) {
      console.error("AI recommendation failed:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "We couldn't get your AI recommendation. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const recommendedVilla = villas.find((v) => v.id === recommendation?.villaId);

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
             <Sparkles className="w-8 h-8 text-accent" /> AI-Powered Recommendation
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Not sure where to start? Let our AI assistant find the perfect villa for you based on your unique tastes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Tell Us What You're Looking For</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="searchHistory"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Past vacations or places you've liked?</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="e.g., 'quiet beach towns in Italy', 'modern apartments in Tokyo'" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="preferences"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>What's your ideal vibe?</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="e.g., 'relaxing, private, close to nature, good for couples'" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="specifiedNeeds"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Any must-haves?</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="e.g., 'at least 3 bedrooms, a private pool, under $500/night'" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Getting Recommendation...</> : 'Find My Perfect Villa'}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <div className="flex items-center justify-center min-h-[300px] lg:min-h-full rounded-lg bg-background p-4">
                {isLoading && (
                    <div className="text-center text-muted-foreground">
                        <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary mb-4" />
                        <p>Our AI is searching for your perfect match...</p>
                    </div>
                )}
                {!isLoading && recommendation && recommendedVilla && (
                    <div className="w-full space-y-4">
                        <Alert className="bg-primary/10 border-primary/50">
                            <Sparkles className="h-4 w-4" />
                            <AlertTitle className="font-headline">Here's why we chose this villa for you:</AlertTitle>
                            <AlertDescription>
                               {recommendation.reason}
                            </AlertDescription>
                        </Alert>
                        <VillaCard villa={recommendedVilla} />
                    </div>
                )}
                 {!isLoading && recommendation && !recommendedVilla && (
                    <div className="text-center text-muted-foreground">
                        <p>Our AI recommended Villa {recommendation.villaId}, but we couldn't find it in our list. Here's the reason it provided:</p>
                        <p className="mt-4 italic">"{recommendation.reason}"</p>
                    </div>
                )}
                {!isLoading && !recommendation && (
                     <div className="text-center text-muted-foreground">
                        <p className="font-headline text-lg">Your personalized recommendation will appear here.</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
}
