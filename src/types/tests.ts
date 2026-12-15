export type TestStatus = "available" | "retry" | "completed";

export type QuestionType = "text" | "single" | "multiple"

export type testType = {
    id: number,
    title: string,
    course: string,
    deadline: string,
    description: string,
    organization: string;
    direction: string,
    durationMinutes: number,
    attempts: number,
    score: number,
    maxScore: number,
    status: TestStatus,
    tags: string[];
}

export type testRun = {
    id: number,
    title: string,
    description: string,
    questions: Question[]
}

export interface Question {
    id: string,
    points: number,
    title: string,
    description?: string,
    type: QuestionType,
    options?: AnswerType[],
    correctAnswers: string[]
}

export interface AnswerType {
    id: string,
    text: string,
}