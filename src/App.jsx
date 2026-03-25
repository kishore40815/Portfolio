import { lazy, Suspense } from 'react';
import AuroraBackdrop from './components/AuroraBackdrop';
import HeroMinimal from './components/HeroMinimal';
import MinimalNav from './components/MinimalNav';

const AboutMinimal = lazy(() => import('./components/AboutMinimal'));
const SkillsMinimal = lazy(() => import('./components/SkillsMinimal'));
const ProjectsMinimal = lazy(() => import('./components/ProjectsMinimal'));
const EducationMinimal = lazy(() => import('./components/EducationMinimal'));
const ContactMinimal = lazy(() => import('./components/ContactMinimal'));

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-white animate-page-fade">
      <AuroraBackdrop />
      <MinimalNav />

      <main className="mx-auto grid w-[min(94%,980px)] gap-6 py-6 md:gap-8 md:py-8">
        <HeroMinimal />

        <Suspense fallback={<div className="h-16" />}>
          <div className="zig-left md:w-[88%]">
            <AboutMinimal />
          </div>

          <div className="zig-right md:ml-auto md:w-[88%]">
            <SkillsMinimal />
          </div>

          <div className="zig-left md:w-[90%]">
            <ProjectsMinimal />
          </div>

          <div className="zig-right md:ml-auto md:w-[88%]">
            <EducationMinimal />
          </div>

          <div className="zig-left md:w-[90%]">
            <ContactMinimal />
          </div>
        </Suspense>
      </main>

      <footer className="mx-auto w-[min(94%,980px)] pb-8 pt-2 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} R. Kishore</p>
      </footer>
    </div>
  );
}

export default App;
