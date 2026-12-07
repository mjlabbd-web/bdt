import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronRight,
  Copy,
  FileSpreadsheet,
  Share2,
  UserCheck,
  Users,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

export const PromotionPage: React.FC = () => {
  const { user, showToast } = usePlatform();
  const inviteCode = user?.inviteCode || 'A914831303616';
  const inviteUrl = `https://a9pay.com/#/auth?invite=${inviteCode}`;

  const [activeSheet, setActiveSheet] = useState<
    null | 'invite' | 'partner' | 'subordinate' | 'commission' | 'rules'
  >(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast(`${label} copied: ${text}`, 'success');
  };

  return (
    <AppShell>
      <div className="pb-6">
        {/* Top Commission Summary */}
        <div className="bg-gradient-to-b from-white to-[#F7F8FC] px-4 pt-4 pb-5 text-center border-b border-slate-100">
          <div className="text-xs font-semibold text-slate-500">Yesterday&apos;s total commission</div>
          <div className="text-3xl font-extrabold text-slate-900 font-mono-num mt-1">৳0.00</div>
          <div className="mt-1.5 inline-block rounded-full bg-rose-50 px-3 py-0.5 text-[11px] font-semibold text-[#FA4E49]">
            Upgrade the level to increase commission income
          </div>
        </div>

        <div className="px-3 mt-3 space-y-3">
          {/* Direct Subordinates vs Team Subordinates Card */}
          <div className="rounded-2xl bg-white overflow-hidden shadow-sm border border-slate-100">
            <div className="grid grid-cols-2 coral-gradient text-white text-center text-xs font-bold">
              <div className="py-2.5 px-2 border-r border-white/25 flex items-center justify-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Direct subordinates</span>
              </div>
              <div className="py-2.5 px-2 flex items-center justify-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>Team subordinates</span>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-100 text-center">
              {[
                {
                  register: 0,
                  depositNum: 0,
                  depositAmt: 0,
                  firstDeposit: 0,
                },
                {
                  register: 0,
                  depositNum: 0,
                  depositAmt: 0,
                  firstDeposit: 0,
                },
              ].map((col, idx) => (
                <div key={idx} className="p-3 space-y-3">
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 font-mono-num">
                      {col.register}
                    </div>
                    <div className="text-[11px] text-slate-500">Number of register</div>
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#16B964] font-mono-num">
                      {col.depositNum}
                    </div>
                    <div className="text-[11px] text-slate-500">Deposit number</div>
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#FFA11B] font-mono-num">
                      {col.depositAmt}
                    </div>
                    <div className="text-[11px] text-slate-500">Deposit amount</div>
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-800 font-mono-num">
                      {col.firstDeposit}
                    </div>
                    <div className="text-[11px] text-slate-500">First deposit users</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* INVITATION LINK CTA */}
          <button
            type="button"
            onClick={() => setActiveSheet('invite')}
            className="w-full py-3 rounded-full coral-gradient text-white text-sm font-extrabold tracking-wide shadow-md shadow-[#FA4E49]/25 active:scale-[0.99] transition-transform cursor-pointer"
          >
            INVITATION LINK
          </button>

          {/* Agency Menu Rows */}
          <div className="rounded-2xl bg-white shadow-sm border border-slate-100 divide-y divide-slate-100 overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveSheet('partner')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-rose-50 text-[#FA4E49] flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-slate-800">Partner rewards</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => handleCopy(inviteCode, 'Invitation code')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Copy className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-slate-800">Copy invitation code</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono-num text-slate-500">
                <span>{inviteCode}</span>
                <Copy className="w-3.5 h-3.5 text-[#FA4E49]" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveSheet('subordinate')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-slate-800">Subordinate data</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSheet('commission')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <FileSpreadsheet className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-slate-800">Commission detail</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSheet('rules')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-slate-800">Invitation rules</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      <ModalSheet
        open={activeSheet === 'invite'}
        onClose={() => setActiveSheet(null)}
        title="Invitation Link (Demo)"
      >
        <div className="space-y-3 text-center">
          <div className="rounded-xl bg-[#F6F7FC] p-3 text-xs font-mono-num text-slate-700 break-all border border-slate-200">
            {inviteUrl}
          </div>
          <button
            type="button"
            onClick={() => handleCopy(inviteUrl, 'Invitation link')}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            Copy & Share Link
          </button>
        </div>
      </ModalSheet>

      {/* Partner Rewards Modal */}
      <ModalSheet
        open={activeSheet === 'partner'}
        onClose={() => setActiveSheet(null)}
        title="Partner Rewards (Demo)"
      >
        <div className="space-y-2.5 text-xs">
          {[
            { tier: '1st Deposit ≥ ৳500', reward: '৳55' },
            { tier: '1st Deposit ≥ ৳1,000', reward: '৳115' },
            { tier: '1st Deposit ≥ ৳5,000', reward: '৳555' },
          ].map((item) => (
            <div
              key={item.tier}
              className="flex items-center justify-between rounded-xl bg-[#F6F7FC] p-3"
            >
              <span className="font-semibold text-slate-700">{item.tier}</span>
              <span className="font-extrabold text-[#FA4E49] font-mono-num">{item.reward}</span>
            </div>
          ))}
        </div>
      </ModalSheet>

      {/* Subordinate Data Modal */}
      <ModalSheet
        open={activeSheet === 'subordinate'}
        onClose={() => setActiveSheet(null)}
        title="Subordinate Data (Demo)"
      >
        <div className="text-center py-6 space-y-2">
          <Users className="w-10 h-10 text-slate-300 mx-auto" />
          <div className="text-sm font-bold text-slate-700">No subordinate records yet</div>
          <p className="text-xs text-slate-500">
            Share your demo code ({inviteCode}) to test invitation tracking.
          </p>
        </div>
      </ModalSheet>

      {/* Commission Detail Modal */}
      <ModalSheet
        open={activeSheet === 'commission'}
        onClose={() => setActiveSheet(null)}
        title="Commission Detail (Demo)"
      >
        <div className="space-y-2 text-xs text-slate-600">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span>Tier 1 Direct Rebate</span>
            <span className="font-bold text-slate-900">0.60%</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span>Tier 2 Team Rebate</span>
            <span className="font-bold text-slate-900">0.18%</span>
          </div>
          <div className="flex justify-between py-2">
            <span>Settlement Schedule</span>
            <span className="font-bold text-[#FA4E49]">Daily 01:00 AM</span>
          </div>
        </div>
      </ModalSheet>

      {/* Rules Modal */}
      <ModalSheet
        open={activeSheet === 'rules'}
        onClose={() => setActiveSheet(null)}
        title="Agency Rules"
      >
        <p className="text-xs text-slate-600 leading-relaxed">
          Commission tiers and subordinate metrics in this UI demonstrate multi-level agency
          reporting in simulated mode without real financial transactions.
        </p>
      </ModalSheet>
    </AppShell>
  );
};
