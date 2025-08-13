// src/components/algoviz/DataStructurePanel.tsx
'use client';

import { PanelHeader, PanelTitle, PanelContent } from '@/components/ui/panel';
import { DataStructure, ArrayData, TreeData, LinkedListData } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useMemo } from 'react';
import ReactFlow, { MiniMap, Controls, Background, Edge, Node } from 'reactflow';
import 'reactflow/dist/style.css';
import { BotMessageSquare } from 'lucide-react';

interface DataStructurePanelProps {
  dataStructures: DataStructure[] | undefined;
}

const nodeTypes = {
    custom: (props: any) => (
      <div className={`px-4 py-2 shadow-md rounded-md ${props.data.highlighted ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
        {props.data.label}
      </div>
    ),
  };
  
  const edgeStyles = {
      animated: true,
      style: { stroke: 'hsl(var(--primary))' },
  };

export function DataStructurePanel({ dataStructures }: DataStructurePanelProps) {
  return (
    <>
      <PanelHeader>
        <PanelTitle>Data Structures</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex-1 flex flex-col items-center justify-center p-0 min-h-[200px] overflow-hidden">
        {dataStructures && dataStructures.length > 0 ? (
          dataStructures.map((ds, index) => {
            if (ds.type === 'array') {
              return <ArrayVisualizer key={index} data={ds} />;
            }
            if (ds.type === 'tree') {
                return <TreeVisualizer key={index} data={ds} />;
            }
            if (ds.type === 'linked-list') {
                return <LinkedListVisualizer key={index} data={ds} />;
            }
            return <p key={index}>Unsupported data structure: {ds.type}</p>;
          })
        ) : (
          <div className="text-center text-muted-foreground flex flex-col items-center gap-4 p-8">
            <BotMessageSquare className="w-12 h-12" />
            <p className="text-sm">No data structures to display.</p>
            <p className="text-xs">Run code to see data structures.</p>
          </div>
        )}
      </PanelContent>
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

function TreeVisualizer({ data }: { data: TreeData }) {
    const { nodes, edges } = useMemo(() => {
        const flowNodes: Node[] = data.nodes.map(node => ({
            id: node.id,
            data: { label: node.label || node.value, highlighted: node.highlighted },
            position: { x: 0, y: 0 }, // Position will be calculated by layouting algorithm
            type: 'custom',
        }));
        const flowEdges: Edge[] = data.edges.map(edge => ({...edge, ...edgeStyles}));
        return { nodes: flowNodes, edges: flowEdges };
    }, [data]);
    
    return (
        <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            fitView
            className="bg-transparent"
        >
            <MiniMap style={{backgroundColor: 'hsl(var(--background))'}}/>
            <Controls />
            <Background />
        </ReactFlow>
    );
}

function LinkedListVisualizer({ data }: { data: LinkedListData }) {
    const { nodes, edges } = useMemo(() => {
        const flowNodes: Node[] = data.nodes.map((node, i) => ({
            id: node.id,
            data: { label: String(node.value), highlighted: node.highlighted },
            position: { x: i * 150, y: 50 },
            type: 'custom',
        }));
        const flowEdges: Edge[] = data.edges.map(edge => ({ ...edge, ...edgeStyles, animated: true }));
        return { nodes: flowNodes, edges: flowEdges };
    }, [data]);

    return (
        <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            fitView
            className="bg-transparent"
        >
            <Controls />
            <Background />
        </ReactFlow>
    );
}
