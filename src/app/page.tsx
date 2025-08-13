// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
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
import { DataStructurePanel } from '@/components/algoviz/DataStructurePanel';
import { factorialAlgorithm } from '@/lib/algorithms';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, PlayCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Panel, PanelContent, PanelHeader, PanelTitle } from '@/components/ui/panel';

const formSchema = z.object({
  code: z.string().min(1, 'Code cannot be empty.'),
  language: z.enum(['javascript', 'python', 'c', 'cpp', 'java']),
  prompt: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function HomePage() {
  const [algorithmData, setAlgorithmData] = useState<AlgorithmData>(factorialAlgorithm);
  const [isGeneratingTrace, setIsGeneratingTrace] = useState(false);
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);
  const { toast } = useToast();

  const visualization = useVisualization(algorithmData);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: factorialAlgorithm.code.join('\n'),
      language: 'javascript',
      prompt: '',
    },
  });

  // Update textarea when algorithmData changes from a source other than the form
  useEffect(() => {
    form.setValue('code', algorithmData.code.join('\n'));
  }, [algorithmData, form]);

  const handleGenerateCode = async () => {
    const { prompt, language } = form.getValues();
    if (!prompt) {
      form.setError('prompt', { message: 'Please enter a prompt to generate code.' });
      return;
    }
    setIsGeneratingCode(true);
    try {
      const result = await generateCode({ prompt, language });
      form.setValue('code', result.code);
      form.clearErrors('prompt');
    } catch (error) {
      console.error('Error generating code:', error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Code',
        description: 'Failed to generate code. Please try a different prompt.',
      });
    } finally {
      setIsGeneratingCode(false);
    }
  };

  async function handleVisualize(values: FormValues) {
    setIsGeneratingTrace(true);
    visualization.controls.reset();
    try {
      const output = await generateTrace({ code: values.code, language: values.language });
      if (output.trace.length === 0) {
        throw new Error('The generated trace is empty. The AI may not have understood the code.');
      }
      setAlgorithmData({
        name: 'Custom Algorithm',
        code: values.code.split('\n'),
        trace: output.trace,
      });
    } catch (error) {
      console.error('Error generating trace:', error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Visualization',
        description:
          error instanceof Error
            ? error.message
            : 'An unknown error occurred. Please check your code or try again.',
      });
    } finally {
      setIsGeneratingTrace(false);
    }
  }

  return (
    <div className="flex flex-col h-full bg-background text-foreground font-body overflow-hidden">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleVisualize)} className="flex flex-col h-full">
          <header className="p-2 px-4 border-b flex items-center justify-between gap-4 flex-wrap">
            <h1 className="text-lg font-semibold tracking-tight">Algorithm Visualizer</h1>
            <div className="flex items-center gap-2">
              <Collapsible open={isAiPanelOpen} onOpenChange={setIsAiPanelOpen} className="space-y-2">
                <CollapsibleTrigger asChild>
                  <Button variant="outline">
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate with AI
                    {isAiPanelOpen ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-4 p-4 border rounded-lg bg-card absolute top-full right-4 mt-2 z-10 w-full max-w-lg shadow-lg">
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
                                <FormLabel>AI Prompt</FormLabel>
                                <div className="flex gap-2">
                                    <FormControl>
                                        <Input placeholder="e.g., 'Quicksort algorithm'" {...field} />
                                    </FormControl>
                                    <Button type="button" onClick={handleGenerateCode} disabled={isGeneratingCode}>
                                        {isGeneratingCode ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                                    </Button>
                                </div>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
                </CollapsibleContent>
              </Collapsible>
              <Button type="submit" disabled={isGeneratingTrace} className="bg-green-600 hover:bg-green-700 text-white">
                {isGeneratingTrace ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <PlayCircle className="mr-2 h-4 w-4" />
                )}
                Visualize
              </Button>
            </div>
          </header>

          <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-hidden">
            <div className="lg:col-span-3 h-full overflow-hidden flex flex-col gap-4">
              <Panel className="flex-1 flex flex-col">
                <PanelHeader>
                    <PanelTitle>Code Editor</PanelTitle>
                </PanelHeader>
                <PanelContent className="p-0 flex-1">
                     <FormField
                        control={form.control}
                        name="code"
                        render={({ field }) => (
                        <FormItem className="h-full">
                            <FormControl className="h-full">
                            <CodePanel
                                code={field.value.split('\n')}
                                activeLine={visualization.currentStep.line}
                                onCodeChange={(newCode) => field.onChange(newCode)}
                                editable
                            />
                            </FormControl>
                            <FormMessage className="p-2"/>
                        </FormItem>
                        )}
                    />
                </PanelContent>
              </Panel>
            </div>

            <div className="lg:col-span-6 h-full flex flex-col gap-4">
              <Panel className="flex-[2] flex flex-col">
                <DataStructurePanel dataStructures={visualization.currentStep.dataStructures} />
              </Panel>
              <Panel className="flex-1 flex flex-col">
                <VisualizationPanel visualization={visualization.currentStep.visualization} />
              </Panel>
            </div>

            <div className="lg:col-span-3 h-full overflow-hidden flex flex-col">
              <Panel className="flex-1 flex flex-col">
                <StatePanel
                  variables={visualization.currentStep.variables}
                  callStack={visualization.currentStep.callStack}
                />
              </Panel>
            </div>
          </main>

          <div className="border-t bg-background/95 backdrop-blur-sm">
            <Controls controls={visualization.controls} state={visualization.state} />
          </div>
        </form>
      </Form>
    </div>
  );
}
