/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { AccountPage } from './pages/AccountPage';
import { ActivityPage } from './pages/ActivityPage';
import { AuthPage } from './pages/AuthPage';
import { DepositPage } from './pages/DepositPage';
import { HomePage } from './pages/HomePage';
import { LiveGamesPage } from './pages/LiveGamesPage';
import { PromotionPage } from './pages/PromotionPage';
import { SlotsPage } from './pages/SlotsPage';
import { VipPage } from './pages/VipPage';
import { WalletPage } from './pages/WalletPage';
import { WinGoPage } from './pages/WinGoPage';
import { WithdrawPage } from './pages/WithdrawPage';

export default function App() {
  return (
    <PlatformProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wingo" element={<WinGoPage />} />
          <Route path="/slots" element={<SlotsPage />} />
          <Route path="/live" element={<LiveGamesPage />} />
          <Route path="/activity" element={<ActivityPage />} />
          <Route path="/promotion" element={<PromotionPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/deposit" element={<DepositPage />} />
          <Route path="/withdraw" element={<WithdrawPage />} />
          <Route path="/vip" element={<VipPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </PlatformProvider>
  );
}
