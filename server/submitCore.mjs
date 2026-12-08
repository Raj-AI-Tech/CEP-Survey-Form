import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.resolve(__dirname, '../src/data/surveySchema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

export const FORM_ACTION_URL = schema.formActionUrl;
export const QUESTIONS = schema.questions;

/**
 * Validates incoming survey answers against the centralized survey schema.
 * Accepts either a plain map { [entryId]: string | string[] } or an array of [key, value] pairs.
 */
export function normalizeAndValidateAnswers(rawEntries) {
  /** @type {Map<string, string[]>} */
  const grouped = new Map();

  if (Array.isArray(rawEntries)) {
    for (const [key, value] of rawEntries) {
      if (typeof key !== 'string' || typeof value !== 'string') continue;
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(value);
    }
  } else if (rawEntries && typeof rawEntries === 'object') {
    for (const [key, value] of Object.entries(rawEntries)) {
      if (Array.isArray(value)) {
        grouped.set(
          key,
          value.filter((v) => typeof v === 'string')
        );
      } else if (typeof value === 'string') {
        grouped.set(key, [value]);
      }
    }
  }

  const errors = [];
  /** @type {Array<[string, string]>} */
  const verifiedPairs = [];

  for (const q of QUESTIONS) {
    const selected = grouped.get(q.entryId) ?? [];
    if (q.required && selected.length === 0) {
      errors.push(`Question ${q.id} (${q.entryId}) is required.`);
      continue;
    }
    if (q.type === 'single' && selected.length > 1) {
      errors.push(`Question ${q.id} allows only a single selection.`);
      continue;
    }
    for (const option of selected) {
      if (!q.options.includes(option)) {
        errors.push(`Invalid option "${option}" for Question ${q.id}.`);
      } else {
        verifiedPairs.push([q.entryId, option]);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    pairs: verifiedPairs,
    grouped,
  };
}

/**
 * Submits validated survey pairs to Google Forms server-side and verifies real acceptance.
 */
export async function submitToGoogleFormVerified(rawEntries) {
  const validation = normalizeAndValidateAnswers(rawEntries);
  if (!validation.valid) {
    return {
      ok: false,
      verified: false,
      status: 400,
      code: 'VALIDATION_ERROR',
      message: validation.errors[0] || 'Please complete all required questions.',
      details: validation.errors,
    };
  }

  const bodyParams = new URLSearchParams();
  for (const [key, value] of validation.pairs) {
    bodyParams.append(key, value);
  }

  try {
    const response = await fetch(FORM_ACTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        'User-Agent': 'CEP-Survey-Verifier/1.0',
      },
      body: bodyParams.toString(),
      redirect: 'follow',
    });

    const html = await response.text();
    const hasConfirmationText =
      /your response has been recorded/i.test(html) ||
      /freebirdFormviewerViewResponseConfirmation/i.test(html) ||
      /Submit another response/i.test(html);

    if (response.status === 200 && hasConfirmationText) {
      return {
        ok: true,
        verified: true,
        status: 200,
        message: 'Response verified and recorded by Google Forms.',
      };
    }

    if (response.status === 400) {
      const hasMultiChoiceMismatch =
        (validation.grouped.get('entry.73306370')?.length ?? 0) > 1 ||
        (validation.grouped.get('entry.1521718123')?.length ?? 0) > 1;

      const hasQuestionChangedMsg = /The question has changed/i.test(html);

      return {
        ok: false,
        verified: false,
        status: 422,
        code: 'GOOGLE_FORM_REJECTED',
        message:
          hasMultiChoiceMismatch && hasQuestionChangedMsg
            ? 'Google Forms rejected multiple selections on Question 8 or 12 because those fields are currently configured as single-choice ("Multiple choice") instead of "Checkboxes" in the Google Form editor.'
            : 'Google Forms rejected the submission payload. Please review your selections and try again.',
        details: hasQuestionChangedMsg
          ? ['Google Forms returned HTTP 400 ("The question has changed. Please review your response.").']
          : [`Google Forms returned HTTP ${response.status}.`],
      };
    }

    return {
      ok: false,
      verified: false,
      status: 502,
      code: 'UNVERIFIED_RESPONSE',
      message:
        'Could not confirm that Google Forms accepted the submission. Please try again in a moment.',
      details: [`Unexpected HTTP ${response.status} from Google Forms.`],
    };
  } catch (err) {
    return {
      ok: false,
      verified: false,
      status: 503,
      code: 'NETWORK_ERROR',
      message:
        'Unable to reach the survey collection server. Check your connection and try again.',
      details: [err instanceof Error ? err.message : String(err)],
    };
  }
}
