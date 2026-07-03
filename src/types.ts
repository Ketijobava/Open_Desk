export interface User {
  id: string;
  name: string;
  mode: 'ask' | 'help' | 'both';
  selectedCategories?: string[]; // categories the helper wants to answer
}

export interface Question {
  id: string;
  title: string;
  description: string;
  categories: string[];
  authorId: string;
  createdAt: string;
  status: 'open' | 'answered' | 'closed';
}

export interface QuestionResponse {
  id: string;
  questionId: string;
  content: string;
  responderId: string;
  createdAt: string;
}
