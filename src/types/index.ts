export interface VariableState {
  [key: string]: any;
}

export interface CallStackFrame {
  id: string;
  functionName: string;
  args: Record<string, any>;
  returnValue?: number | string | null;
}

export interface VisualizationState {
  stack: { id: string; value: string; result?: string | number }[];
  message: string;
}

export type DataStructure = ArrayData;

export interface ArrayData {
    type: 'array';
    name: string;
    elements: ArrayElement[];
}

export interface ArrayElement {
    id: string | number;
    value: number;
    highlighted: boolean;
}

export interface ExecutionStep {
  id: number;
  line: number;
  variables: VariableState;
  callStack: CallStackFrame[];
  visualization: VisualizationState;
  dataStructures: DataStructure[];
}

export interface AlgorithmData {
  name: string;
  code: string[];
  trace: ExecutionStep[];
}
