import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LessonPathSection } from './components/LessonPathSection';
import { LessonModal } from './components/LessonModal';
import { ProjectBlueprintsSection } from './components/ProjectBlueprintsSection';
import { ConceptLibrarySection } from './components/ConceptLibrarySection';
import { ConceptModal } from './components/ConceptModal';
import { ModelsGuideSection } from './components/ModelsGuideSection';
import { LabsSection, type LabTabId } from './components/LabsSection';
import { SetupRescueSection } from './components/SetupRescueSection';
import { TemplatesHubSection } from './components/TemplatesHubSection';
import { PitfallsSection } from './components/PitfallsSection';
import { QuizSection } from './components/QuizSection';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { LESSONS } from './data/lessons';
import { CONCEPTS } from './data/concepts';
import { PROJECT_BLUEPRINTS } from './data/blueprints';
import { QUIZ_QUESTIONS } from './data/templatesAndQuiz';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Concept, Lesson } from './types';

export default function App() {
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('vibeschool-theme', 'dark');
  const [completedLessonIds, setCompletedLessonIds] = useLocalStorage<number[]>(
    'vibeschool-lessons-done',
    []
  );
  const [masteredConceptIds, setMasteredConceptIds] = useLocalStorage<string[]>(
    'vibeschool-concepts-done',
    []
  );
  const [quizAnswers, setQuizAnswers] = useLocalStorage<Record<string, number>>(
    'vibeschool-quiz-answers',
    {}
  );

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeLab, setActiveLab] = useState<LabTabId>('token');
  const [activeBlueprintId, setActiveBlueprintId] = useState<string>(PROJECT_BLUEPRINTS[0].id);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (e.key === '/' && !searchOpen && !selectedLesson && !selectedConcept) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (
          tag !== 'INPUT' &&
          tag !== 'TEXTAREA' &&
          !(e.target as HTMLElement | null)?.isContentEditable
        ) {
          e.preventDefault();
          setSearchOpen(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, selectedLesson, selectedConcept]);

  const toggleLesson = (id: number) => {
    setCompletedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleConcept = (id: string) => {
    setMasteredConceptIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSelectQuizAnswer = (questionId: string, optionIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const resetProgress = () => {
    setCompletedLessonIds([]);
    setMasteredConceptIds([]);
    setQuizAnswers({});
  };

  const correctQuizCount = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const totalItems = LESSONS.length + CONCEPTS.length + QUIZ_QUESTIONS.length;
  const completedTotal =
    completedLessonIds.length + masteredConceptIds.length + correctQuizCount;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070913] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        completedCount={completedTotal}
        totalCount={totalItems}
      />

      <main>
        <Hero
          onStartLesson1={() => setSelectedLesson(LESSONS[0])}
          onOpenSearch={() => setSearchOpen(true)}
          completedLessons={completedLessonIds.length}
          completedConcepts={masteredConceptIds.length}
          correctQuizCount={correctQuizCount}
        />

        <LessonPathSection
          completedLessonIds={completedLessonIds}
          onSelectLesson={setSelectedLesson}
          onToggleLesson={toggleLesson}
        />

        <ProjectBlueprintsSection
          activeBlueprintId={activeBlueprintId}
          onSelectBlueprint={setActiveBlueprintId}
        />

        <ConceptLibrarySection
          masteredConceptIds={masteredConceptIds}
          onSelectConcept={setSelectedConcept}
          onToggleConcept={toggleConcept}
        />

        <ModelsGuideSection />

        <LabsSection activeLab={activeLab} onChangeLab={setActiveLab} />

        <SetupRescueSection />

        <TemplatesHubSection />

        <PitfallsSection />

        <QuizSection
          quizAnswers={quizAnswers}
          onSelectAnswer={handleSelectQuizAnswer}
          onResetQuiz={() => setQuizAnswers({})}
          completedLessonsCount={completedLessonIds.length}
          masteredConceptsCount={masteredConceptIds.length}
        />
      </main>

      <Footer onResetProgress={resetProgress} completedCount={completedTotal} />

      <LessonModal
        lesson={selectedLesson}
        isCompleted={selectedLesson ? completedLessonIds.includes(selectedLesson.id) : false}
        onClose={() => setSelectedLesson(null)}
        onToggleComplete={toggleLesson}
        onNavigate={setSelectedLesson}
      />

      <ConceptModal
        concept={selectedConcept}
        isMastered={selectedConcept ? masteredConceptIds.includes(selectedConcept.id) : false}
        onClose={() => setSelectedConcept(null)}
        onToggleMastered={toggleConcept}
        onSelectConcept={setSelectedConcept}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectLesson={setSelectedLesson}
        onSelectConcept={setSelectedConcept}
        onSelectBlueprint={setActiveBlueprintId}
      />
    </div>
  );
}
