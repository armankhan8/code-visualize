'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { simplifyAlgorithm } from '@/ai/flows/simplify-algorithm';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  algorithm: z.string().min(20, 'Algorithm must be at least 20 characters long.'),
});

type FormValues = z.infer<typeof formSchema>;

export function AiSimplifier() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      algorithm: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await simplifyAlgorithm(values);
      setResult(output.simplifiedPseudocode);
    } catch (error) {
      console.error('Error simplifying algorithm:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to simplify the algorithm. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="algorithm"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Complex Algorithm</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Paste your complex algorithm code here..."
                    className="min-h-[200px] font-mono"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Simplify
          </Button>
        </form>
      </Form>
      {(isLoading || result) && (
        <Card>
          <CardHeader>
            <CardTitle>Simplified Pseudocode</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <pre className="bg-muted p-4 rounded-md text-sm whitespace-pre-wrap font-mono">
                <code>{result}</code>
              </pre>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
