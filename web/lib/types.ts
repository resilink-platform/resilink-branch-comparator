export interface Priority {
  id: string;
  label: string;
  iconKey: string;
}

export interface BranchOption {
  id: string;
  label: string;
  category: string;
}

export interface ConfigResponse {
  branches: BranchOption[];
  priorities: Priority[];
}

export interface Tradeoff {
  trading: string[];
  gaining: string[];
}

export interface BranchResult {
  id: string;
  label: string;
  score: number;
  rank: number;
  stars: number;
  explanation: string;
  tradeoff: Tradeoff | null;
  insight: string;
  shadowReality: string;
}

export interface CompareResponse {
  topPriorityLabel: string;
  results: BranchResult[];
}

export interface CompareRequest {
  priorityOrder: string[];
  branches: string[];
}
