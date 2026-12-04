import React from 'react';
import { X, Zap, Shield, HeartHandshake } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RocketIllustration } from '../common/RocketIllustration';

export const RocketModal: React.FC = () => {
  const { isRocketModalOpen, setIsRocketModalOpen } = useApp();

  if (!isRocketModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-[#0F1023] border border-[#1D203F] text-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden">
        {/* Glow behind modal */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={() => setIsRocketModalOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-4">
          <RocketIllustration size={80} />
        </div>

        <div className="text-center space-y-2 mb-6">
          <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            NovaTech Mission
          </span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Build. Grow. Excel. Together.
          </h2>
          <p className="text-xs text-[#8E94B0] max-w-md mx-auto leading-relaxed">
            NovaTech powers enterprise intelligence and next-generation engineering teams to innovate at lightning speed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mb-6">
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-center space-y-1">
            <Zap className="w-5 h-5 text-indigo-400 mx-auto" />
            <h4 className="font-bold text-white">Velocity</h4>
            <p className="text-[10px] text-gray-400">10x delivery speed through unified workflows.</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-center space-y-1">
            <Shield className="w-5 h-5 text-emerald-400 mx-auto" />
            <h4 className="font-bold text-white">Security</h4>
            <p className="text-[10px] text-gray-400">Enterprise grade reliability & compliance.</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-center space-y-1">
            <HeartHandshake className="w-5 h-5 text-amber-400 mx-auto" />
            <h4 className="font-bold text-white">Culture</h4>
            <p className="text-[10px] text-gray-400">124 passionate creators collaborating seamlessly.</p>
          </div>
        </div>

        <button
          onClick={() => setIsRocketModalOpen(false)}
          className="w-full py-2.5 rounded-xl bg-[#5046E5] hover:bg-[#4338CA] text-white font-semibold text-xs transition-colors shadow-lg shadow-indigo-600/30 cursor-pointer"
        >
          Close & Return to Dashboard
        </button>
      </div>
    </div>
  );
};
