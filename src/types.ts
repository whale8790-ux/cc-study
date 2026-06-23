export interface LessonSection {
  id: string;
  title: string;
  subtitle?: string;
  content: string[]; // split by paragraphs
  codeSnippet?: {
    code: string;
    language: string;
    title?: string;
  };
  tips?: string[];
  interactivePrompt?: string; // Prompt to copy to terminal simulator
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  sections: LessonSection[];
}

export interface TerminalMessage {
  id: string;
  type: 'input' | 'output' | 'system' | 'error' | 'success' | 'tool-call' | 'diff';
  content: string;
  timestamp: string;
  toolName?: string;
  diffData?: {
    filename: string;
    additions: string[];
    deletions: string[];
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}
