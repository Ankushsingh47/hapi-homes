import React, { useCallback, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HapiMnemonicLoader } from './components/brand/HapiMnemonicLoader';
import { SiteLayout } from './components/layout/SiteLayout';
import { HomePage } from './pages/HomePage';
import { ModelsCatalogPage } from './pages/ModelsCatalogPage';
import { ModelDetailPage } from './pages/ModelDetailPage';
import { ConfiguratorPage } from './pages/ConfiguratorPage';
import { ProcessPage } from './pages/ProcessPage';
import { ShowroomPage } from './pages/ShowroomPage';

export const App: React.FC = () => {
  const [showMnemonic, setShowMnemonic] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('hapi_mnemonic_seen') !== '1';
    } catch {
      return true;
    }
  });

  const handleLoaderComplete = useCallback(() => {
    setShowMnemonic(false);
    try {
      sessionStorage.setItem('hapi_mnemonic_seen', '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleReplayMnemonic = useCallback(() => {
    setShowMnemonic(true);
  }, []);

  return (
    <BrowserRouter>
      {showMnemonic && <HapiMnemonicLoader onComplete={handleLoaderComplete} />}
      <SiteLayout onReplayMnemonic={handleReplayMnemonic}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/models" element={<ModelsCatalogPage />} />
          <Route path="/models/:slug" element={<ModelDetailPage />} />
          <Route path="/configurator" element={<ConfiguratorPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/showroom" element={<ShowroomPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  );
};

export default App;
