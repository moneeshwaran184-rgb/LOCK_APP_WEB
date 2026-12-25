import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from './config/site';
import {
  parseReleaseMetadata,
  resolveReleaseState,
  type ResolvedReleaseState,
} from './lib/release';
import { ScrollVideoBackground } from './components/ScrollVideoBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AppPreviewSection } from './components/AppPreviewSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DownloadSection } from './components/DownloadSection';
import { InstallationSection } from './components/InstallationSection';
import { PrivacySection } from './components/PrivacySection';
import { PrivacyPage } from './components/PrivacyPage';
import { Footer } from './components/Footer';

type RouteView = 'home' | 'privacy';

function readRouteFromHash(): RouteView {
  return window.location.hash === '#/privacy' ? 'privacy' : 'home';
}

export function App() {
  const [route, setRoute] = useState<RouteView>(() => readRouteFromHash());
  const progressBarRef = useRef<HTMLSpanElement | null>(null);
  const [releaseState, setReleaseState] = useState<ResolvedReleaseState>({
    status: 'loading',
    release: null,
    downloadUrl: null,
    unavailableReason: null,
  });

  const handleScrollProgress = useCallback((progress: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => setRoute(readRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRelease() {
      try {
        const res = await fetch(SITE_CONFIG.versionMetadataUrl, {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: unknown = await res.json();
        const metadata = parseReleaseMetadata(json, SITE_CONFIG.defaultMinAndroid);
        setReleaseState(resolveReleaseState(metadata, SITE_CONFIG.downloadUrlOverride));
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setReleaseState(resolveReleaseState(null, SITE_CONFIG.downloadUrlOverride));
      }
    }

    loadRelease();
    return () => controller.abort();
  }, []);

  const navigateToSection = (sectionId: string) => {
    if (route !== 'home') {
      window.location.hash = '';
      setRoute('home');
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openPrivacyPage = () => {
    window.location.hash = '#/privacy';
    setRoute('privacy');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goHome = () => {
    if (route !== 'home') {
      window.location.hash = '';
      setRoute('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-[#E2E2E9]">
      <ScrollVideoBackground onProgressFrame={handleScrollProgress} routeKey={route} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          onNavigateSection={navigateToSection}
          onOpenPrivacyPage={openPrivacyPage}
          onGoHome={goHome}
          progressBarRef={progressBarRef}
        />

        <div className="flex-1">
          {route === 'privacy' ? (
            <PrivacyPage onBack={goHome} packageName={SITE_CONFIG.packageName} />
          ) : (
            <main>
              <HeroSection
                releaseState={releaseState}
                defaultMinAndroid={SITE_CONFIG.defaultMinAndroid}
                onViewFeatures={() => navigateToSection('features')}
                onJumpToDownload={() => navigateToSection('download')}
              />
              <AppPreviewSection />
              <FeaturesSection />
              <DownloadSection
                releaseState={releaseState}
                packageName={SITE_CONFIG.packageName}
              />
              <InstallationSection />
              <PrivacySection onOpenPrivacyPage={openPrivacyPage} />
            </main>
          )}
        </div>

        <Footer
          versionName={releaseState.release?.versionName ?? null}
          sourceCodeUrl={SITE_CONFIG.sourceCodeUrl}
          onOpenPrivacyPage={openPrivacyPage}
          onNavigateSection={navigateToSection}
        />
      </div>
    </div>
  );
}

export default App;
