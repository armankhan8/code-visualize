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

export type DataStructure = ArrayData | TreeData | LinkedListData;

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

export interface TreeNode {
    id: string;
    value: string | number;
    label?: string;
    highlighted: boolean;
    children?: string[];
}

export interface TreeData {
    type: 'tree';
    name: string;
    nodes: TreeNode[];
    edges: {
        id: string;
        source: string;
        target: string;
    }[];
}

export interface LinkedListNode {
    id: string;
    value: string | number;
    highlighted: boolean;
}

export interface LinkedListData {
    type: 'linked-list';
    name: string;
    nodes: LinkedListNode[];
    edges: {
        id: string;
        source: string;
        target: string;
    }[];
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
