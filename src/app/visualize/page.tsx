// src/app/visualize/page.tsx
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateTrace } from '@/ai/flows/generate-trace';
import { generateCode } from '@/ai/flows/generate-code';
import type { AlgorithmData } from '@/types';
import { useVisualization } from '@/hooks/use-visualization';
import { CodePanel } from '@/components/algoviz/CodePanel';
import { VisualizationPanel } from '@/components/algoviz/VisualizationPanel';
import { StatePanel } from '@/components/algoviz/StatePanel';
import { Controls } from '@/components/algoviz/Controls';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, PencilRuler } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DataStructurePanel } from '@/components/algoviz/DataStructurePanel';

const formSchema = z.object({
  code: z.string().min(10, 'Code must be at least 10 characters long.'),
  language: z.enum(['javascript', 'python', 'c', 'cpp', 'java']),
  prompt: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const defaultAlgorithm: AlgorithmData = {
  name: 'Your Algorithm',
  code: ['// Paste your code, generate it with AI, and click Visualize'],
  trace: [
    {
      id: 0,
      line: 1,
      variables: {},
      callStack: [],
      visualization: {
        stack: [],
        message: 'Ready to visualize your code!',
      },
      dataStructures: [],
    },
  ],
};

export default function VisualizePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [algorithmData, setAlgorithmData] = useState<AlgorithmData>(defaultAlgorithm);
  const { toast } = useToast();

  const visualization = useVisualization(algorithmData);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
      language: 'javascript',
      prompt: '',
    },
  });

  const handleGenerateCode = async () => {
      const { prompt, language } = form.getValues();
      if (!prompt) {
          form.setError('prompt', { message: 'Please enter a prompt to generate code.'});
          return;
      }
      setIsGenerating(true);
      try {
        const result = await generateCode({ prompt, language });
        form.setValue('code', result.code);
        form.clearErrors('prompt');
      } catch (error) {
        console.error('Error generating code:', error);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to generate code. Please try a different prompt.',
        });
      } finally {
          setIsGenerating(false);
      }
  }

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    visualization.controls.reset();
    try {
      const output = await generateTrace({ code: values.code, language: values.language });
      setAlgorithmData({
        name: 'Custom Algorithm',
        code: values.code.split('\n'),
        trace: output.trace,
      });
    } catch (error) {
      console.error('Error generating trace:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate the visualization. Please check your code or try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleBack = () => {
    setAlgorithmData(defaultAlgorithm);
    form.reset();
    visualization.controls.reset();
  };

  return (
    <div className="flex flex-col h-full bg-background text-foreground font-body overflow-hidden">
      {algorithmData === defaultAlgorithm ? (
        <div className="flex-1 flex items-center justify-center p-4 overflow-y-auto">
            <Card className="w-full max-w-3xl bg-card/70 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Visualize Your Code</CardTitle>
                    <CardDescription>
                        Generate code with AI or paste your own, then click Visualize to see it in action.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                              control={form.control}
                              name="language"
                              render={({ field }) => (
                                  <FormItem>
                                  <FormLabel>Language</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <FormControl>
                                      <SelectTrigger>
                                          <SelectValue placeholder="Select a language" />
                                      </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                      <SelectItem value="javascript">JavaScript</SelectItem>
                                      <SelectItem value="python">Python</SelectItem>
                                      <SelectItem value="java">Java</SelectItem>
                                      <SelectItem value="c">C</SelectItem>
                                      <SelectItem value="cpp">C++</SelectItem>
                                      </SelectContent>
                                  </Select>
                                  <FormMessage />
                                  </FormItem>
                              )}
                          />
                           <FormField
                                control={form.control}
                                name="prompt"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Generate Code from Prompt</FormLabel>
                                    <div className="flex gap-2">
                                        <FormControl>
                                            <Input placeholder="e.g., 'Quicksort algorithm'" {...field} />
                                        </FormControl>
                                        <Button type="button" onClick={handleGenerateCode} disabled={isGenerating} variant="outline">
                                            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                                            <span className="ml-2 hidden md:inline">Generate</span>
                                        </Button>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="code"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Your Code</FormLabel>
                                <FormControl>
                                <Textarea
                                    placeholder="function bubbleSort(arr) { ... }"
                                    className="min-h-[300px] font-mono bg-background/80 text-sm"
                                    {...field}
                                />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={isLoading} className="w-full">
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PencilRuler className="mr-2 h-4 w-4" />}
                            Visualize
                        </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
      ) : (
        <div className="flex flex-col h-full">
            <header className="p-2 px-4 border-b flex items-center justify-end">
                <Button variant="outline" onClick={handleBack}>
                    Visualize Another
                </Button>
            </header>
            <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-hidden">
                <div className="lg:col-span-3 h-full overflow-hidden flex flex-col gap-4">
                <Card className="flex-1 flex flex-col">
                    <CodePanel code={algorithmData.code} activeLine={visualization.currentStep.line} />
                </Card>
                </div>
                
                <div className="lg:col-span-6 h-full flex flex-col gap-4">
                    <Card className="flex-[2] flex flex-col">
                        <DataStructurePanel dataStructures={visualization.currentStep.dataStructures} />
                    </Card>
                    <Card className="flex-1 flex flex-col">
                        <VisualizationPanel visualization={visualization.currentStep.visualization} />
                    </Card>
                </div>

                <div className="lg:col-span-3 h-full overflow-hidden flex flex-col">
                <Card className="flex-1 flex flex-col">
                    <StatePanel
                        variables={visualization.currentStep.variables}
                        callStack={visualization.currentStep.callStack}
                    />
                </Card>
                </div>
            </main>
            <div className="border-t bg-background/95 backdrop-blur-sm">
                <Controls controls={visualization.controls} state={visualization.state} />
            </div>
        </div>
      )}
    </div>
  );
}
