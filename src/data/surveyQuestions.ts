import schema from './surveySchema.json';

export type QuestionType = 'single' | 'multiple';

export interface SurveyQuestion {
  id: number;
  entryId: string;
  type: QuestionType;
  required: boolean;
  category: string;
  prompt: string;
  instruction?: string;
  options: readonly string[];
}

export type SurveyAnswers = Record<string, string[]>;

export const GOOGLE_FORM_ACTION_URL: string = schema.formActionUrl;

export const SURVEY_QUESTIONS: readonly SurveyQuestion[] =
  schema.questions as SurveyQuestion[];

export const TOTAL_QUESTIONS = SURVEY_QUESTIONS.length;

export const ENTRY_ID_BY_QUESTION_ID: Readonly<Record<number, string>> =
  Object.fromEntries(SURVEY_QUESTIONS.map((q) => [q.id, q.entryId]));

export function isQuestionAnswered(
  question: SurveyQuestion,
  answers: SurveyAnswers
): boolean {
  const selected = answers[question.entryId];
  return Array.isArray(selected) && selected.length > 0;
}

export function validateAllAnswers(answers: SurveyAnswers): {
  valid: boolean;
  missingQuestionIds: number[];
} {
  const missingQuestionIds: number[] = [];

  for (const question of SURVEY_QUESTIONS) {
    const selected = answers[question.entryId] ?? [];
    if (question.required && selected.length === 0) {
      missingQuestionIds.push(question.id);
      continue;
    }
    const allValidOptions = selected.every((val) =>
      question.options.includes(val)
    );
    if (!allValidOptions) {
      missingQuestionIds.push(question.id);
    }
    if (question.type === 'single' && selected.length > 1) {
      missingQuestionIds.push(question.id);
    }
  }

  return {
    valid: missingQuestionIds.length === 0,
    missingQuestionIds,
  };
}
