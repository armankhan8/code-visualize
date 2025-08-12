'use client';

import { factorialAlgorithm } from '@/lib/algorithms';
import { useVisualization } from '@/hooks/use-visualization';
import { Header } from '@/components/algoviz/Header';
import { CodePanel } from '@/components/algoviz/CodePanel';
import { VisualizationPanel } from '@/components/algoviz/VisualizationPanel';
import { StatePanel } from '@/components/algoviz/StatePanel';
import { Controls } from '@/components/algoviz/Controls';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Wand2 } from 'lucide-react';
import { DataStructurePanel } from '@/components/algoviz/DataStructurePanel';


export default function Home() {
  const {
    currentStep,
    algorithm,
    controls,
    state,
  } = useVisualization(factorialAlgorithm);

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body">
      <Header onReset={controls.reset}>
        <Link href="/visualize" passHref>
          <Button>
            <Wand2 className="mr-2 h-4 w-4" />
            Visualize Custom Code
          </Button>
        </Link>
      </Header>
      
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-hidden">
        <div className="lg:col-span-3 h-full overflow-hidden flex flex-col gap-4">
          <Card className="flex-1 flex flex-col">
            <CodePanel code={algorithm.code} activeLine={currentStep.line} />
          </Card>
        </div>
        
        <div className="lg:col-span-6 h-full flex flex-col gap-4">
            <Card className="flex-[2] flex flex-col">
                <DataStructurePanel dataStructures={currentStep.dataStructures} />
            </Card>
            <Card className="flex-1 flex flex-col">
                <VisualizationPanel visualization={currentStep.visualization} />
            </Card>
        </div>

        <div className="lg:col-span-3 h-full overflow-hidden flex flex-col">
           <Card className="flex-1 flex flex-col">
            <StatePanel
              variables={currentStep.variables}
              callStack={currentStep.callStack}
            />
          </Card>
        </div>
      </main>
      
      <div className="border-t bg-background/95 backdrop-blur-sm">
        <Controls controls={controls} state={state} />
      </div>
    </div>
  );
}
