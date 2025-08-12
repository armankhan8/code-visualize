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

export default function Home() {
  const {
    currentStep,
    algorithm,
    controls,
    state,
  } = useVisualization(factorialAlgorithm);

  return (
    <div className="flex flex-col h-screen bg-background font-body text-foreground">
      <Header onReset={controls.reset} />
      <Separator />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-10 gap-4 p-4 overflow-hidden">
        <Card className="lg:col-span-3 h-full overflow-hidden flex flex-col">
          <CodePanel code={algorithm.code} activeLine={currentStep.line} />
        </Card>
        <div className="lg:col-span-4 h-full flex flex-col gap-4">
          <Card className="flex-1 flex flex-col">
            <VisualizationPanel visualization={currentStep.visualization} />
          </Card>
        </div>
        <Card className="lg:col-span-3 h-full overflow-hidden flex flex-col">
          <StatePanel
            variables={currentStep.variables}
            callStack={currentStep.callStack}
          />
        </Card>
      </main>
      <div className="border-t bg-background/80 backdrop-blur-sm">
        <Controls controls={controls} state={state} />
      </div>
    </div>
  );
}
