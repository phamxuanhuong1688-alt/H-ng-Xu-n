export interface BookReviewData {
  title: string;
  hook: string;
  summary: string;
  analysis: string;
  message: string;
  audience: string;
  hashtags: string[];
  rawContent: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  READING_IMAGE = 'READING_IMAGE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}