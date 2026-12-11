/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { BioHerdProvider, useBioHerd } from './context/BioHerdContext';
import { LandingPage } from './pages/LandingPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { MyLivestock } from './pages/MyLivestock';
import { AnimalHealthProfile } from './pages/AnimalHealthProfile';
import { FindVeterinarian } from './pages/FindVeterinarian';
import {
  FarmFinancePage,
  FeedingGuidePage,
  ReportsPage,
  SettingsPage,
  VaccinationCalendarPage,
} from './pages/FarmTools';

const AppRouter: React.FC = () => {
  const { route } = useBioHerd();

  switch (route) {
    case 'landing':
      return <LandingPage />;
    case 'dashboard':
      return <FarmerDashboard />;
    case 'livestock':
      return <MyLivestock />;
    case 'health-profile':
      return <AnimalHealthProfile />;
    case 'veterinary':
      return <FindVeterinarian />;
    case 'vaccinations':
      return <VaccinationCalendarPage />;
    case 'feeding':
      return <FeedingGuidePage />;
    case 'finance':
      return <FarmFinancePage />;
    case 'reports':
      return <ReportsPage />;
    case 'settings':
      return <SettingsPage />;
    default:
      return <LandingPage />;
  }
};

export default function App() {
  return (
    <BioHerdProvider>
      <AppRouter />
    </BioHerdProvider>
  );
}
