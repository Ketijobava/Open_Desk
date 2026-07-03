import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { Question, QuestionResponse } from '../types';

const STORAGE_KEY_QUESTIONS = 'opendesk_api_questions';
const STORAGE_KEY_RESPONSES = 'opendesk_api_responses';

// Predefined mock questions to populate the database on first load
const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'q_1',
    title: 'How do I prep for the CSCI 101 final exam?',
    description: 'The final is coming up in two weeks and covers data structures, recursion, and search algorithms. What are the best resources or practice tests to study?',
    categories: ['Academics', 'Exams', 'Programming'],
    authorId: 'user_mock_1',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    status: 'answered'
  },
  {
    id: 'q_2',
    title: 'Best places to find affordable off-campus housing?',
    description: 'Looking for a shared apartment or room near campus for the next semester. Budget is around $400/month. Any good websites or student forums to check?',
    categories: ['Housing', 'Finance', 'Student Life'],
    authorId: 'user_mock_2',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    status: 'open'
  },
  {
    id: 'q_3',
    title: 'Is anyone looking for a frontend developer intern this summer?',
    description: 'I have experience with React, Tailwind CSS, and TypeScript. Looking for a local or remote internship to get some hands-on experience in the industry. Happy to share my portfolio!',
    categories: ['Career', 'Programming'],
    authorId: 'user_mock_3',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: 'open'
  },
  {
    id: 'q_4',
    title: 'How do you guys manage your budget as a freshman?',
    description: 'Between textbooks, meal plans, and social activities, I am spending way too much money. What are your top tips for saving money on campus?',
    categories: ['Finance', 'Student Life'],
    authorId: 'user_mock_4',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    status: 'open'
  }
];

const INITIAL_RESPONSES: QuestionResponse[] = [
  {
    id: 'r_1',
    questionId: 'q_1',
    content: 'Focus heavily on the practice exams provided on the course website! The professor usually structures the questions very similarly. Also, drawing recursion trees by hand really helped me understand the trace loops.',
    responderId: 'user_mock_5',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'r_2',
    questionId: 'q_1',
    content: 'Check out LeetCode easy problems for recursion and binary trees. It is the best way to gain muscle memory for programming. There is also a study group meeting at the library every Tuesday!',
    responderId: 'user_mock_6',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Load or initialize our data
function getStoredQuestions(): Question[] {
  const data = localStorage.getItem(STORAGE_KEY_QUESTIONS);
  if (!data) {
    localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(INITIAL_QUESTIONS));
    return INITIAL_QUESTIONS;
  }
  return JSON.parse(data);
}

function getStoredResponses(): QuestionResponse[] {
  const data = localStorage.getItem(STORAGE_KEY_RESPONSES);
  if (!data) {
    localStorage.setItem(STORAGE_KEY_RESPONSES, JSON.stringify(INITIAL_RESPONSES));
    return INITIAL_RESPONSES;
  }
  return JSON.parse(data);
}

function saveQuestions(questions: Question[]) {
  localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(questions));
}

function saveResponses(responses: QuestionResponse[]) {
  localStorage.setItem(STORAGE_KEY_RESPONSES, JSON.stringify(responses));
}

// Create real Axios instance
export const api = axios.create({
  baseURL: 'https://api.opendesk.local',
  timeout: 5000,
});

// Configure custom adapter to intercept calls and behave exactly like a real backend server (JSON Server)
api.defaults.adapter = async (config: any): Promise<any> => {
  // Simulate network latency (250ms)
  await new Promise((resolve) => setTimeout(resolve, 250));

  const { method, url, data } = config;
  const cleanUrl = url?.replace('https://api.opendesk.local', '') || '';

  const questions = getStoredQuestions();
  const responses = getStoredResponses();

  try {
    // 1. GET /questions
    if (method === 'get' || method === 'GET') {
      if (cleanUrl.startsWith('/questions/')) {
        // GET /questions/:id
        const id = cleanUrl.split('/questions/')[1];
        const question = questions.find((q) => q.id === id);

        if (!question) {
          return {
            data: { error: 'Question not found' },
            status: 404,
            statusText: 'Not Found',
            headers: {},
            config,
          };
        }

        // Return question WITH its answers included
        const questionResponses = responses.filter((r) => r.questionId === id);
        return {
          data: { ...question, responses: questionResponses },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        };
      } else if (cleanUrl === '/questions' || cleanUrl.startsWith('/questions?')) {
        // Return list of questions
        return {
          data: questions,
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        };
      }
    }

    // 2. POST /questions
    if (method === 'post' || method === 'POST') {
      if (cleanUrl === '/questions') {
        const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
        const newQuestion: Question = {
          id: `q_${Date.now()}`,
          title: parsedData.title,
          description: parsedData.description,
          categories: parsedData.categories || [],
          authorId: parsedData.authorId || 'anonymous_user',
          createdAt: new Date().toISOString(),
          status: 'open',
        };

        const updatedQuestions = [newQuestion, ...questions];
        saveQuestions(updatedQuestions);

        // Also add to user's "My Requests" in localStorage to keep in sync
        const user = localStorage.getItem('user');
        if (user) {
          const u = JSON.parse(user);
          const historyKey = `requests_${u.id}`;
          const currentRequests = JSON.parse(localStorage.getItem(historyKey) || '[]');
          localStorage.setItem(historyKey, JSON.stringify([newQuestion.id, ...currentRequests]));
        }

        return {
          data: newQuestion,
          status: 201,
          statusText: 'Created',
          headers: {},
          config,
        };
      }

      // 3. POST /responses
      if (cleanUrl === '/responses') {
        const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
        const newResponse: QuestionResponse = {
          id: `r_${Date.now()}`,
          questionId: parsedData.questionId,
          content: parsedData.content,
          responderId: parsedData.responderId || 'anonymous_helper',
          createdAt: new Date().toISOString(),
        };

        const updatedResponses = [...responses, newResponse];
        saveResponses(updatedResponses);

        // Update corresponding question status to 'answered'
        const updatedQuestions = questions.map((q) => {
          if (q.id === parsedData.questionId) {
            return { ...q, status: 'answered' as const };
          }
          return q;
        });
        saveQuestions(updatedQuestions);

        // Also add to user's "My Responses" in localStorage to keep in sync
        const user = localStorage.getItem('user');
        if (user) {
          const u = JSON.parse(user);
          const historyKey = `responses_${u.id}`;
          const currentResponses = JSON.parse(localStorage.getItem(historyKey) || '[]');
          localStorage.setItem(historyKey, JSON.stringify([newResponse.id, ...currentResponses]));
        }

        return {
          data: newResponse,
          status: 201,
          statusText: 'Created',
          headers: {},
          config,
        };
      }
    }

    // Catch-all
    return {
      data: { error: 'Endpoint not found' },
      status: 404,
      statusText: 'Not Found',
      headers: {},
      config,
    };
  } catch (err: any) {
    console.error('API mock adapter error:', err);
    return {
      data: { error: 'Internal Server Error' },
      status: 500,
      statusText: 'Internal Server Error',
      headers: {},
      config,
    };
  }
};
