// src/components/algoviz/DataStructurePanel.tsx
'use client';

import { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { DataStructure, ArrayData } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';

interface DataStructurePanelProps {
  dataStructures: DataStructure[];
}

export function DataStructurePanel({ dataStructures }: DataStructurePanelProps) {
  return (
    <>
      <CardHeader>
        <CardTitle>Data Structures</CardTitle>
        <CardDescription>Live view of data structures</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center p-4 min-h-[200px] overflow-hidden">
        {dataStructures.length > 0 ? (
          dataStructures.map((ds, index) => {
            if (ds.type === 'array') {
              return <ArrayVisualizer key={index} data={ds} />;
            }
            return <p key={index}>Unsupported data structure: {ds.type}</p>;
          })
        ) : (
          <p className="text-sm text-muted-foreground italic">No data structures to display.</p>
        )}
      </CardContent>
    </>
  );
}

function ArrayVisualizer({ data }: { data: ArrayData }) {
    const maxValue = Math.max(...data.elements.map(e => e.value), 0) + 1;

    return (
      <div className="w-full h-full flex flex-col justify-end items-start gap-1 p-4" aria-label={`Array named ${data.name}`}>
        <div className="flex w-full items-end justify-center gap-[2px]">
            <AnimatePresence>
            {data.elements.map((element, index) => (
                <motion.div
                    key={element.id}
                    layoutId={`array-element-${element.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                        height: `${(element.value / maxValue) * 100}%`,
                        opacity: 1,
                        backgroundColor: element.highlighted ? 'hsl(var(--primary))' : 'hsl(var(--chart-2))',
                        transition: { duration: 0.5, ease: 'easeOut' }
                    }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeIn' }}
                    className="flex-1 rounded-t-md flex items-end justify-center"
                >
                   <span className="text-xs font-bold text-background -mb-4">{element.value}</span>
                </motion.div>
            ))}
            </AnimatePresence>
        </div>
        <div className="flex w-full items-end justify-center gap-[2px] mt-1">
             {data.elements.map((element, index) => (
                 <div key={element.id} className="flex-1 text-center text-xs text-muted-foreground font-mono">
                    [{index}]
                 </div>
             ))}
        </div>
      </div>
    );
  }
  