
export type ViewState = 'dashboard' | 'reading' | 'listening' | 'writing' | 'vocabulary' | 'grammar' | 'speaking';

export enum Difficulty {
  Beginner = 'Band 4.0-5.0',
  Intermediate = 'Band 5.0-6.0',
  Advanced = 'Band 6.0+',
}

export interface UserProgress {
  points: number;
  level: number;
  streak: number;
  badges: string[];
  completedLessons: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index
  explanation: string;
}

export interface FlashcardData {
  id: string;
  word: string;
  definition: string;
  example: string;
  vietnameseMeaning: string;
  type: string; // noun, verb, etc.
}

// --- IELTS READING SPECIFIC TYPES ---

export type ReadingQuestionType = 'multiple_choice' | 'true_false_not_given' | 'matching_headings' | 'summary_completion';

export interface ReadingParagraph {
  id: string; // "A", "B", "C"
  title?: string;
  content: string; // The text content
}

export interface BaseReadingQuestion {
  id: string;
  questionText: string;
  correctAnswer: string;
  explanation: string;
}

export interface MultipleChoiceQuestion extends BaseReadingQuestion {
  options: string[];
}

export interface ReadingQuestionGroup {
  id: string;
  type: ReadingQuestionType;
  instruction: string; // e.g., "Questions 1-4: Do the following statements..."
  // Data specific to the group type
  questions: (BaseReadingQuestion | MultipleChoiceQuestion)[]; 
  
  // For matching headings
  headings?: { id: string, text: string }[]; // List of headings (i, ii, iii...)
  
  // For summary completion
  summaryTitle?: string;
  summaryText?: string; // Text with placeholders like [1], [2]...
}

export interface ReadingPassage {
  title: string;
  paragraphs: ReadingParagraph[];
  questionGroups: ReadingQuestionGroup[];
}

// ------------------------------------

export interface ListeningExercise {
  transcript: string; // For generating audio
  questions: QuizQuestion[];
}

export type WritingTaskType = 'academic_task1' | 'general_task1' | 'task2';

export type Task1ChartType = 'line' | 'bar' | 'pie' | 'mixed' | 'map' | 'process' | 'table';

export interface WritingTask {
  taskType: WritingTaskType;
  topic: string;
  instruction: string;
  
  // For Academic Task 1
  chartType?: Task1ChartType; 
  dataRepresentation?: string; // Text description for Maps/Process or Tables
  
  // Image Data for Map/Process
  generatedImage?: string; // Base64 string of the generated chart/map

  // Primary Data (For Line, Bar, Pie, Table, or Chart 1 in Mixed)
  chartData?: any[]; 
  chartConfig?: {
    xAxisKey: string;
    seriesKeys: string[]; 
    yAxisLabel?: string;
  };

  // Secondary Data (Specifically for 'Mixed' type, e.g., a Table accompanying a Bar chart)
  secondaryChartType?: 'table' | 'pie' | 'line' | 'bar';
  secondaryChartData?: any[];
  secondaryChartConfig?: {
    xAxisKey: string;
    seriesKeys: string[]; 
  };

  structureHint?: string[];
  vocabularyHint?: string[];
}

export interface WritingHistoryItem {
  id: string;
  timestamp: number;
  taskType: WritingTaskType;
  topic: string;
  instruction: string;
  submission: string;
  feedback: string;
  difficulty: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  audioUrl?: string; // Store user recording URL
}

export interface SpeakingPrompt {
  id: string;
  text: string;
  ipa?: string; // Phonetic transcription for words
  meaning: string;
  type: 'word' | 'sentence';
}

export interface SpeakingFeedback {
  score: number; // 0-100
  pronunciationScore: number;
  fluencyScore?: number; // Only for sentences
  feedback: string; // Vietnamese feedback
  correctedIPA?: string; // What the AI heard
  errors: string[]; // Specific words or sounds pronounced wrong
  sampleAnswer: string; // New field: Band 8+ sample answer
}

export enum IELTSPart {
  Part1 = 'Part 1: Interview',
  Part2 = 'Part 2: Long Turn',
  Part3 = 'Part 3: Discussion',
}

export interface CueCard {
  topic: string;
  bullets: string[];
}

export interface ConversationTurn {
  role: 'user' | 'model';
  text: string;
  userTranscript?: string;
  feedback?: SpeakingFeedback;
  cueCard?: CueCard; // Optional, only for Part 2 start
}

export interface ConversationCorrection {
  original: string;
  correction: string;
  explanation: string; // Why it was corrected (Grammar, Vocab, etc)
  type: 'grammar' | 'vocabulary' | 'pronunciation' | 'naturalness';
}

export interface ConversationReport {
  overallScore: number; // 1.0 - 9.0 scale
  fluencyScore: number;
  vocabularyScore: number;
  grammarScore: number;
  pronunciationScore: number;
  generalComment: string; // Summary in Vietnamese
  corrections: ConversationCorrection[];
}

export interface SpeakingPart2Feedback {
  overallScore: number;
  fluencyScore: number;
  vocabularyScore: number;
  grammarScore: number;
  pronunciationScore: number;
  feedback: string;
  strengths: string[];
  areasForImprovement: string[];
  userTranscript: string;
  sampleAnswer: string; // New field: Band 8+ sample answer
}
