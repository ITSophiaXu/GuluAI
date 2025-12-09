import React, { useState } from 'react';
import { LandingView } from './views/LandingView';
import { DashboardView } from './views/DashboardView';
import { ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');

  return (
    <>
      {view === 'landing' ? (
        <LandingView onStart={() => setView('dashboard')} />
      ) : (
        <DashboardView onBack={() => setView('landing')} />
      )}
    </>
  );
};

export default App;