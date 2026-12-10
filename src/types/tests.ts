export type TestStatus = "available" | "retry" | "completed";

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