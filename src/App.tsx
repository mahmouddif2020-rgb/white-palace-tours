/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { HomePage } from './pages/HomePage';
import { FlightsPage } from './pages/FlightsPage';

const isFlightsPage =
  typeof window !== 'undefined' && /^\/flights(\/|$)/.test(window.location.pathname);

export default function App() {
  return (
    <LanguageProvider>{isFlightsPage ? <FlightsPage /> : <HomePage />}</LanguageProvider>
  );
}
