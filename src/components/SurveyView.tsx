import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Send,
} from 'lucide-react';
import {
  FormEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import {
  SURVEY_QUESTIONS,
  SurveyAnswers,
  TOTAL_QUESTIONS,
  isQuestionAnswered,
} from '../data/surveyQuestions';
import { submitSurveyAnswers } from '../services/googleFormSubmit';
import { BrandMark } from './BrandMark';

interface SurveyViewProps {
  answers: SurveyAnswers;
  currentIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onSelectOption: (
    entryId: string,
    option: string,
    mode: 'single' | 'multiple'
  ) => void;
  onCompleted: () => void;
}

type TransitionDirection = 'forward' | 'backward';

export function SurveyView({
  answers,
  currentIndex,
  onChangeIndex,
  onSelectOption,
  onCompleted,
}: SurveyViewProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastDirection, setLastDirection] =
    useState<TransitionDirection>('forward');
  const [useCssFallbackAnim, setUseCssFallbackAnim] = useState(false);

  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const formId = useId();

  const question = SURVEY_QUESTIONS[currentIndex];
  const selectedOptions = answers[question.entryId] ?? [];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === TOTAL_QUESTIONS - 1;

  const formattedStep = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(TOTAL_QUESTIONS).padStart(2, '0');
  const progressPercent = Math.round(
    ((currentIndex + 1) / TOTAL_QUESTIONS) * 100
  );

  const navigateWithTransition = useCallback(
    (nextIndex: number, direction: TransitionDirection) => {
      setValidationError(null);
      setSubmitError(null);
      setLastDirection(direction);

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const docWithVT = document as Document & {
        startViewTransition?: (options: {
          update: () => void;
          types?: string[];
        }) => { finished: Promise<void> };
      };

      const applyUpdate = () => {
        flushSync(() => {
          onChangeIndex(nextIndex);
        });
      };

      if (
        !prefersReducedMotion &&
        typeof docWithVT.startViewTransition === 'function'
      ) {
        setUseCssFallbackAnim(false);
        const vt = docWithVT.startViewTransition({
          update: applyUpdate,
          types: [direction],
        });
        vt.finished.finally(() => {
          headingRef.current?.focus({ preventScroll: true });
        });
      } else {
        setUseCssFallbackAnim(true);
        applyUpdate();
        requestAnimationFrame(() => {
          headingRef.current?.focus({ preventScroll: true });
        });
      }
    },
    [onChangeIndex]
  );

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const handleOptionToggle = (option: string) => {
    if (isSubmitting) return;
    onSelectOption(question.entryId, option, question.type);
    if (validationError) setValidationError(null);
    if (submitError) setSubmitError(null);
  };

  const handlePrevious = () => {
    if (isFirst || isSubmitting) return;
    navigateWithTransition(currentIndex - 1, 'backward');
  };

  const handleStepSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!isQuestionAnswered(question, answers)) {
      setValidationError(
        question.type === 'multiple'
          ? 'Please select at least one option to continue.'
          : 'Please select an option before continuing.'
      );
      return;
    }

    if (!isLast) {
      navigateWithTransition(currentIndex + 1, 'forward');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const result = await submitSurveyAnswers(answers);
    setIsSubmitting(false);

    if (result.ok && result.verified) {
      onCompleted();
      return;
    }

    setSubmitError(result.message);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing || isSubmitting) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const num = Number(event.key);
      if (num >= 1 && num <= question.options.length) {
        const target = event.target as HTMLElement | null;
        if (
          target?.tagName === 'INPUT' &&
          (target as HTMLInputElement).type === 'text'
        ) {
          return;
        }
        event.preventDefault();
        handleOptionToggle(question.options[num - 1]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const enterClass = useCssFallbackAnim
    ? lastDirection === 'forward'
      ? 'question-surface--enter-forward'
      : 'question-surface--enter-backward'
    : '';

  return (
    <div className="survey-stage">
      {/* Top Progress Header */}
      <div className="survey-topbar">
        <div className="survey-topbar-row">
          <div className="survey-brand-tag">
            <BrandMark size="sm" />
            <span>LOCALTECH</span>
          </div>

          <div className="survey-step-counter">
            <span>
              QUESTION {formattedStep} / {formattedTotal}
            </span>
            <span className="survey-percent-pill">{progressPercent}%</span>
          </div>
        </div>

        <div className="survey-progress-track" aria-hidden="true">
          <div
            className="survey-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <progress
          className="visually-hidden"
          value={currentIndex + 1}
          max={TOTAL_QUESTIONS}
          aria-label={`Question ${currentIndex + 1} of ${TOTAL_QUESTIONS} (${progressPercent}%)`}
        />
      </div>

      {/* Central Question Surface */}
      <form
        key={useCssFallbackAnim ? question.id : 'survey-form'}
        id={formId}
        className={`question-surface ${enterClass}`}
        onSubmit={handleStepSubmit}
        noValidate
      >
        <div className="question-badge-row">
          <span className="question-kicker">
            Question {formattedStep} of {formattedTotal}
          </span>
          <span className="question-mode-pill">
            {question.type === 'multiple'
              ? 'Multiple Choice · Select all that apply'
              : 'Single Choice'}
          </span>
        </div>

        <h1
          ref={headingRef}
          className="question-title"
          id={`question-title-${question.id}`}
          tabIndex={-1}
        >
          {question.prompt}
        </h1>

        <p className="question-helper">
          {question.type === 'multiple'
            ? 'Select one or more options that reflect your preference, then click Continue.'
            : 'Choose the option that best matches your experience, then click Continue.'}
        </p>

        <fieldset
          className="options-fieldset"
          aria-labelledby={`question-title-${question.id}`}
        >
          <legend className="visually-hidden">{question.prompt}</legend>
          <div className="options-stack">
            {question.options.map((option, idx) => {
              const inputId = `${formId}-q${question.id}-opt${idx}`;
              const isSelected = selectedOptions.includes(option);
              const inputType =
                question.type === 'multiple' ? 'checkbox' : 'radio';

              return (
                <label
                  key={option}
                  htmlFor={inputId}
                  className={`answer-card ${
                    isSelected ? 'answer-card--selected' : ''
                  }`}
                >
                  <input
                    id={inputId}
                    type={inputType}
                    name={question.entryId}
                    value={option}
                    checked={isSelected}
                    disabled={isSubmitting}
                    onChange={() => handleOptionToggle(option)}
                    className="visually-hidden"
                  />
                  <span
                    className={`answer-indicator ${
                      question.type === 'multiple'
                        ? 'answer-indicator--multiple'
                        : 'answer-indicator--single'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && <Check size={13} strokeWidth={3} />}
                  </span>
                  <span className="answer-text">{option}</span>
                  <span className="answer-shortcut" aria-hidden="true">
                    {idx + 1}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {validationError && (
          <div className="survey-alert" role="alert">
            <AlertCircle
              size={18}
              style={{ flexShrink: 0, marginTop: '2px' }}
              aria-hidden="true"
            />
            <span>{validationError}</span>
          </div>
        )}

        {submitError && (
          <div className="survey-alert" role="alert">
            <AlertCircle
              size={18}
              style={{ flexShrink: 0, marginTop: '2px' }}
              aria-hidden="true"
            />
            <div>
              <strong>Submission could not be verified:</strong> {submitError}
            </div>
          </div>
        )}

        <div className="survey-nav-footer">
          <button
            type="button"
            className="btn-ghost"
            onClick={handlePrevious}
            disabled={isFirst || isSubmitting}
            enterKeyHint="previous"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="submit"
            className="btn-cta"
            disabled={isSubmitting}
            enterKeyHint={isLast ? 'done' : 'next'}
          >
            {isSubmitting ? (
              <>
                <progress
                  className="loading-spinner"
                  aria-label="Submitting survey response"
                />
                <span>Verifying &amp; Submitting…</span>
              </>
            ) : isLast ? (
              <>
                <span>Submit Survey</span>
                <Send size={16} aria-hidden="true" />
              </>
            ) : (
              <>
                <span>Continue</span>
                <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <div className="keyboard-legend" aria-hidden="true">
          <span>
            Press <span className="kbd-chip">1</span>–
            <span className="kbd-chip">{question.options.length}</span> to
            select
          </span>
          <span>
            <span className="kbd-chip">Tab</span> +{' '}
            <span className="kbd-chip">Enter</span> to continue
          </span>
        </div>
      </form>
    </div>
  );
}
