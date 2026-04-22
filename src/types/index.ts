export interface DbUser {
    id: string;
    email: string;
    credits: number;
    usages: ApiUsage[];
    generations: Generation[];
}

export interface ApiUsage {
    id: string;
    userId: string;
    count: number;
}

export interface Generation {
    id: string;
    userId: string;
    prompt: string;
    result: string;
    createdAt: Date;
}

export interface GenerateRequest {
    prompt: string;
}

export interface GenerateResponse {
    text: string;
    remainingCredits: number;
}

export interface ApiError {
    error: string;
    code?: string;
}
