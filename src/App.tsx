/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { AccountPage } from './pages/AccountPage';
import { ActivityAwardPage } from './pages/ActivityAwardPage';
import { ActivityPage } from './pages/ActivityPage';
import { AttendancePage } from './pages/AttendancePage';
import { AuthPage } from './pages/AuthPage';
import { CouponsPage } from './pages/CouponsPage';
import { CustomerServicePage } from './pages/CustomerServicePage';
import { DepositHistoryPage } from './pages/DepositHistoryPage';
import { DepositPage } from './pages/DepositPage';
import { GameStatisticsPage } from './pages/GameStatisticsPage';
import { GiftPage } from './pages/GiftPage';
import { HomePage } from './pages/HomePage';
import { L7CrashPage } from './pages/L7CrashPage';
import { LanguagePage } from './pages/LanguagePage';
import { LiveChatPage } from './pages/LiveChatPage';
import { NotificationPage } from './pages/NotificationPage';
import { PromotionPage } from './pages/PromotionPage';
import { RebatePage } from './pages/RebatePage';
import { SettingsCenterPage } from './pages/SettingsCenterPage';
import { SuperJackpotPage } from './pages/SuperJackpotPage';
import { VipPage } from './pages/VipPage';
import { WalletPage } from './pages/WalletPage';
import { WinGoPage } from './pages/WinGoPage';
import { WithdrawHistoryPage } from './pages/WithdrawHistoryPage';
import { WithdrawPage } from './pages/WithdrawPage';

export default function App() {
  return (
    <div>
      <PlatformProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/wingo" element={<WinGoPage />} />
            <Route path="/l7crash" element={<L7CrashPage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/gift" element={<GiftPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/promotion" element={<PromotionPage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/deposit" element={<DepositPage />} />
            <Route path="/withdraw" element={<WithdrawPage />} />
            <Route path="/vip" element={<VipPage />} />
            <Route path="/customer-service" element={<CustomerServicePage />} />
            <Route path="/livechat" element={<LiveChatPage />} />
            <Route path="/language" element={<LanguagePage />} />
            <Route path="/game-statistics" element={<GameStatisticsPage />} />
            <Route path="/coupons" element={<CouponsPage />} />
            <Route path="/deposit-history" element={<DepositHistoryPage />} />
            <Route path="/withdraw-history" element={<WithdrawHistoryPage />} />
            <Route path="/activity-award" element={<ActivityAwardPage />} />
            <Route path="/super-jackpot" element={<SuperJackpotPage />} />
            <Route path="/rebate" element={<RebatePage />} />
            <Route path="/settings" element={<SettingsCenterPage />} />
            <Route path="/notifications" element={<NotificationPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </PlatformProvider>
    </div>
  );
}
