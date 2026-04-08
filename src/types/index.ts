export type Emotion = 'stressed' | 'confused' | 'anxious' | 'lost' | 'motivated';

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    emotion?: Emotion;
    timestamp: Date;
}

export interface AIResponse {
    understanding: string;
    insight: string;
    actions: string[];
    reflectionQuestion?: string;
}
