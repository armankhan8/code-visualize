export interface VariableState {
  [key: string]: number | string | undefined | null;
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

export interface ExecutionStep {
  id: number;
  line: number;
  variables: VariableState;
  callStack: CallStackFrame[];
  visualization: VisualizationState;
}

export interface AlgorithmData {
  name: string;
  code: string[];
  trace: ExecutionStep[];
}
