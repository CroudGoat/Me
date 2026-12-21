/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { ProfileView } from './components/ProfileView';
import { SocialView } from './components/SocialView';
import { WorksView } from './components/WorksView';
import type { RouteView, WorkId } from './data/siteContent';

function parseHash(): { view: RouteView; workId: WorkId | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'works') return { view: 'works', workId: null };
  if (raw === 'works/baphomet') return { view: 'works', workId: 'baphomet' };
  if (raw === 'works/goatmerge') return { view: 'works', workId: 'goatmerge' };
  if (raw === 'profile') return { view: 'profile', workId: null };
  if (raw === 'social') return { view: 'social', workId: null };
  return { view: 'home', workId: null };
}

function buildHash(view: RouteView, workId: WorkId | null): string {
  if (view === 'home') return '#';
  if (view === 'works' && workId) return `#works/${workId}`;
  return `#${view}`;
}

export default function App() {
  const [route, setRoute] = useState<{ view: RouteView; workId: WorkId | null }>(() => parseHash());

  const navigate = useCallback((view: RouteView, workId: WorkId | null = null) => {
    const nextHash = buildHash(view, workId);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute({ view, workId });
  }, []);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (route.view === 'works' && route.workId) {
        navigate('works', null);
      } else if (route.view !== 'home') {
        navigate('home');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, route]);

  return (
    <div className="min-h-screen w-full bg-[#19694c] text-white relative overflow-hidden">
      {route.view === 'home' && <HomeView />}

      {route.view === 'works' && (
        <WorksView
          selectedWorkId={route.workId}
          onSelectWork={(workId) => navigate('works', workId)}
          onGoHome={() => navigate('home')}
        />
      )}

      {route.view === 'profile' && (
        <ProfileView onGoHome={() => navigate('home')} />
      )}

      {route.view === 'social' && <SocialView onGoHome={() => navigate('home')} />}

      <BottomNav activeView={route.view} onNavigate={(view) => navigate(view)} />
    </div>
  );
}
