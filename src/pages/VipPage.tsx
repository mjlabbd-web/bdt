import React, { useState } from 'react';
import { ChevronRight, Crown, Gift, Percent, Shield, User } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { usePlatform } from '../context/PlatformContext';
import { VIP_TIERS } from '../services/paymentService';

export const VipPage: React.FC = () => {
  const { user, claimDemoBonus } = usePlatform();
  const [selectedLevel, setSelectedLevel] = useState<number>(user?.vipLevel || 2);

  const activeTier = VIP_TIERS.find((t) => t.level === selectedLevel) || VIP_TIERS[1];

  return (
    <AppShell showBack>
      <div className="pb-6">
        {/* Coral VIP Hero Banner */}
        <div className="coral-gradient px-4 pt-3 pb-10 text-white">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-amber-300 flex items-center justify-center shadow-md shrink-0">
              <User className="w-7 h-7 text-white" />
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FFD13B] to-[#F59E0B] px-2.5 py-0.5 text-[11px] font-extrabold text-slate-900 shadow-sm">
                <Crown className="w-3 h-3" />
                <span>VIP{user?.vipLevel || 2}</span>
              </div>
              <div className="text-base font-extrabold tracking-tight">
                {user?.username || 'MemberA9PAY'}
              </div>
            </div>
          </div>
        </div>

        <div className="px-3 -mt-6 space-y-3">
          {/* Experience & Payout Time Card */}
          <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100 space-y-3">
            <div className="grid grid-cols-2 divide-x divide-slate-100 text-center">
              <div>
                <div className="text-base font-extrabold text-[#FA4E49] font-mono-num">
                  {(user?.exp || 119387).toLocaleString()} EXP
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">My experience</div>
              </div>
              <div>
                <div className="text-base font-extrabold text-slate-900 font-mono-num">25 Days</div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">Payout time</div>
              </div>
            </div>
            <div className="rounded-lg bg-[#F6F7FC] px-3 py-1.5 text-center text-[11px] text-slate-500">
              VIP level rewards are settled at 2:00 am on the 1st of every month
            </div>
          </div>

          {/* VIP Benefits Level Selector */}
          <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-[#FA4E49]" aria-hidden="true" />
              <h2 className="text-sm font-extrabold text-slate-900">VIP Benefits level</h2>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {VIP_TIERS.map((tier) => {
                const active = tier.level === selectedLevel;
                return (
                  <button
                    key={tier.level}
                    type="button"
                    onClick={() => setSelectedLevel(tier.level)}
                    className={`rounded-xl py-2 px-1 flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      active ? 'bg-rose-50 ring-2 ring-[#FA4E49]' : 'bg-[#F6F7FC] hover:bg-slate-100'
                    }`}
                  >
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: tier.badgeColor }}
                    >
                      <Crown className="w-4 h-4" />
                    </span>
                    <span
                      className={`text-[11px] font-extrabold ${
                        active ? 'text-[#FA4E49]' : 'text-slate-600'
                      }`}
                    >
                      {tier.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Progress bar for selected tier */}
            <div className="rounded-xl bg-[#F6F7FC] p-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-slate-600">
                  {activeTier.name} Requirement
                </span>
                <span className="font-bold font-mono-num text-[#FA4E49]">
                  {activeTier.requiredExp.toLocaleString()} EXP
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full coral-gradient rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, Math.round(((user?.exp || 119387) / activeTier.requiredExp) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* VIP Benefit Rows */}
            <div className="divide-y divide-slate-100">
              <button
                type="button"
                onClick={() =>
                  claimDemoBonus(activeTier.levelUpReward, `${activeTier.name} Level Up Reward`)
                }
                className="w-full py-3 flex items-center justify-between hover:bg-slate-50 rounded-lg px-1 cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center">
                    <Crown className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-800">Level up rewards</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-extrabold text-[#FFA11B] font-mono-num">
                  <span>{activeTier.levelUpReward}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  claimDemoBonus(
                    Math.max(10, activeTier.monthlyReward),
                    `${activeTier.name} Monthly Reward`
                  )
                }
                className="w-full py-3 flex items-center justify-between hover:bg-slate-50 rounded-lg px-1 cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center">
                    <Gift className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-800">Monthly reward</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-extrabold text-[#FFA11B] font-mono-num">
                  <span>{activeTier.monthlyReward}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  claimDemoBonus(Math.max(10, activeTier.safeReward), `${activeTier.name} Safe Bonus`)
                }
                className="w-full py-3 flex items-center justify-between hover:bg-slate-50 rounded-lg px-1 cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-rose-50 text-[#FA4E49] flex items-center justify-center">
                    <Shield className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-800">Safe</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-extrabold text-[#FFA11B] font-mono-num">
                  <span>{activeTier.safeReward}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>

              <div className="w-full py-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center">
                    <Percent className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-800">Rebate rate</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-extrabold text-[#FA4E49] font-mono-num">
                  <span>{activeTier.rebateRate}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
