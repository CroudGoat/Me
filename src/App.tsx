/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { ProfileView } from './components/ProfileView';
import { SocialView } from './components/SocialView';
import { WorksView } from './components/WorksView';
import type { RouteView, WorkId } from './data/siteContent';

function parseHash(): { view: RouteView; workId: WorkId | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'works') return { view: 'works', workId: null };
  if (raw === 'works/baphomet') return { view: 'works', workId: 'baphomet' };
  if (raw === 'works/goatmerge') return { view: 'works', workId: 'goatmerge' };
  if (raw === 'social') return { view: 'social', workId: null };
  return { view: 'profile', workId: null };
}

function buildHash(view: RouteView, workId: WorkId | null): string {
  if (view === 'profile') return '#profile';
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
      } else if (route.view !== 'profile') {
        navigate('profile');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, route]);

  return (
    <div className="min-h-screen w-full bg-[#111111] text-white relative overflow-x-hidden">
      {route.view === 'works' && (
        <WorksView
          selectedWorkId={route.workId}
          onSelectWork={(workId) => navigate('works', workId)}
          onGoProfile={() => navigate('profile')}
        />
      )}

      {route.view === 'profile' && <ProfileView />}

      {route.view === 'social' && (
        <SocialView onGoProfile={() => navigate('profile')} />
      )}

      <BottomNav activeView={route.view} onNavigate={(view) => navigate(view)} />
    </div>
  );
}
