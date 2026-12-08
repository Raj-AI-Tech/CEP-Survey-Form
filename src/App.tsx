import { useCallback, useEffect, useMemo, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CompletionView } from './components/CompletionView';
import { OverviewView } from './components/OverviewView';
import { AppView, SidebarNav } from './components/SidebarNav';
import { SurveyView } from './components/SurveyView';
import {
  SURVEY_QUESTIONS,
  SurveyAnswers,
  TOTAL_QUESTIONS,
  isQuestionAnswered,
} from './data/surveyQuestions';

const DRAFT_STORAGE_KEY = 'cep_survey_draft_v1';

function loadDraftAnswers(): SurveyAnswers {
  try {
    const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as SurveyAnswers;
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

export function App() {
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [answers, setAnswers] = useState<SurveyAnswers>(loadDraftAnswers);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage errors
    }
  }, [answers]);

  const answeredCount = useMemo(
    () =>
      SURVEY_QUESTIONS.filter((q) => isQuestionAnswered(q, answers)).length,
    [answers]
  );

  const handleSelectOption = useCallback(
    (entryId: string, option: string, mode: 'single' | 'multiple') => {
      setAnswers((prev) => {
        const existing = prev[entryId] ?? [];
        if (mode === 'single') {
          return { ...prev, [entryId]: [option] };
        }
        const exists = existing.includes(option);
        const nextValues = exists
          ? existing.filter((item) => item !== option)
          : [...existing, option];
        return { ...prev, [entryId]: nextValues };
      });
    },
    []
  );

  const handleStartSurvey = useCallback(() => {
    setActiveView('survey');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleted = useCallback(() => {
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setAnswers({});
    setCurrentIndex(0);
    setActiveView('complete');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReturnHome = useCallback(() => {
    setActiveView('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <AmbientBackdrop />

      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="lp-shell">
        <SidebarNav activeView={activeView} onNavigate={setActiveView} />

        <main id="main-content" className="lp-main" tabIndex={-1}>
          {activeView === 'overview' && (
            <OverviewView
              onStartSurvey={handleStartSurvey}
              answeredCount={answeredCount}
              totalQuestions={TOTAL_QUESTIONS}
            />
          )}

          {activeView === 'survey' && (
            <SurveyView
              answers={answers}
              currentIndex={currentIndex}
              onChangeIndex={setCurrentIndex}
              onSelectOption={handleSelectOption}
              onCompleted={handleCompleted}
            />
          )}

          {activeView === 'complete' && (
            <CompletionView onReturnHome={handleReturnHome} />
          )}
        </main>

        <footer className="lp-footer">
          <span>
            LocalTech · Semester 4 Community Engagement Project
          </span>
          <span>
            Academic Research Only
          </span>
        </footer>
      </div>
    </>
  );
}

export default App;
