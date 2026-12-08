import {
  SURVEY_QUESTIONS,
  SurveyAnswers,
  validateAllAnswers,
} from '../data/surveyQuestions';

export interface SubmissionResult {
  ok: boolean;
  verified: boolean;
  status: number;
  code?: string;
  message: string;
  details?: string[];
}

/**
 * Builds a FormData payload matching the exact Google Form entry IDs.
 * Multi-select questions (8 and 12) append repeated fields for the same entry ID.
 */
export function buildSubmissionFormData(answers: SurveyAnswers): FormData {
  const formData = new FormData();

  for (const question of SURVEY_QUESTIONS) {
    const selected = answers[question.entryId] ?? [];
    for (const value of selected) {
      formData.append(question.entryId, value);
    }
  }

  return formData;
}

/**
 * Submits the survey via our server-side verification endpoint (/api/submit),
 * which posts to Google Forms and verifies HTTP 200 acceptance rather than
 * relying on an unreadable opaque no-cors response.
 */
export async function submitSurveyAnswers(
  answers: SurveyAnswers
): Promise<SubmissionResult> {
  const validation = validateAllAnswers(answers);
  if (!validation.valid) {
    return {
      ok: false,
      verified: false,
      status: 400,
      code: 'VALIDATION_ERROR',
      message: `Please answer all required questions before submitting (missing: Question ${validation.missingQuestionIds.join(', ')}).`,
    };
  }

  const formData = buildSubmissionFormData(answers);

  try {
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: formData,
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        verified: false,
        status: response.status || 502,
        code: 'INVALID_SERVER_RESPONSE',
        message:
          'The submission verification service did not return a valid response. Ensure the backend server is running.',
      };
    }

    const result = (await response.json()) as SubmissionResult;
    if (!response.ok || !result.verified) {
      return {
        ok: false,
        verified: false,
        status: result.status || response.status,
        code: result.code || 'SUBMISSION_FAILED',
        message:
          result.message ||
          'We could not verify that your response was recorded. Please try again.',
        details: result.details,
      };
    }

    return result;
  } catch (error) {
    return {
      ok: false,
      verified: false,
      status: 0,
      code: 'NETWORK_ERROR',
      message:
        'Network error while submitting your survey. Please check your connection and try again.',
      details: [error instanceof Error ? error.message : String(error)],
    };
  }
}
