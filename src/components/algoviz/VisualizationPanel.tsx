'use client';

import { PanelHeader, PanelTitle, PanelContent } from '@/components/ui/panel';
import type { VisualizationState } from '@/types';
import { ArrowRight, CheckCircle2, BotMessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface VisualizationPanelProps {
  visualization: VisualizationState | undefined;
}

export function VisualizationPanel({ visualization }: VisualizationPanelProps) {

  if (!visualization) {
    return (
       <>
         <PanelHeader>
           <PanelTitle>Explanation</PanelTitle>
         </PanelHeader>
         <PanelContent className="flex-1 flex flex-col items-center justify-center p-4 min-h-[150px] text-muted-foreground">
            <BotMessageSquare className="w-12 h-12 mb-4"/>
           <p className="text-center text-sm">Waiting for visualization...</p>
           <p className="text-center text-xs">Run code to see a step-by-step explanation.</p>
         </PanelContent>
       </>
     );
  }

  const { stack, message } = visualization;

  return (
    <>
      <PanelHeader>
        <PanelTitle>Explanation</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex-1 flex flex-col items-center justify-center p-4 min-h-[150px] overflow-hidden">
        <AnimatePresence mode="wait">
            <motion.p 
                key={message}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="text-center text-sm mb-4 h-10"
            >
                {message}
            </motion.p>
        </AnimatePresence>
        <div className="w-full max-w-md space-y-2">
            <AnimatePresence>
          {stack.length > 0 ? (
            [...stack].reverse().map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20, transition: {duration: 0.2}}}
                transition={{ type: 'spring', stiffness: 300, damping: 25, delay: index * 0.05 }}
                className="bg-card border rounded-lg p-3 shadow-sm w-full mx-auto"
                style={{ zIndex: stack.length - index }}
              >
                <div className="flex items-center justify-between font-mono text-sm">
                  <span className="text-muted-foreground">{item.value}</span>
                  {item.result !== undefined && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8}}
                        animate={{ opacity: 1, scale: 1}}
                        transition={{ delay: 0.3 }}
                        className="flex items-center gap-2"
                    >
                        <ArrowRight className="w-5 h-5 text-green-500" />
                        <span className="font-bold text-lg text-green-500">{item.result}</span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
             <motion.div 
                key="complete"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8}}
                transition={{type: 'spring', stiffness: 200, damping: 20}}
                className="text-center text-muted-foreground flex flex-col items-center gap-4 p-8"
            >
                <CheckCircle2 className="w-12 h-12 text-green-500" />
                <p className="text-md">Execution Complete</p>
             </motion.div>
          )}
          </AnimatePresence>
        </div>
      </PanelContent>
    </>
  );
}
