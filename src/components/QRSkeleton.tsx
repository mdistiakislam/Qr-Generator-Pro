import React from 'react';
import { Sparkles, QrCode } from 'lucide-react';

interface QRSkeletonProps {
  label?: string;
  size?: number;
}

export const QRSkeleton: React.FC<QRSkeletonProps> = ({
  label = 'Generating Vector Matrix...',
  size,
}) => {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative p-6 select-none overflow-hidden"
      aria-label="Loading QR code preview"
      role="status"
    >
      {/* Ambient background shimmer glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/60 via-indigo-50/40 to-slate-50/60 animate-pulse pointer-events-none" />

      {/* Modern QR Skeleton Grid */}
      <div className="relative w-full max-w-[240px] aspect-square flex flex-col justify-between p-3.5 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Animated sheen highlight passing through */}
        <div className="absolute inset-0 -translate-x-full animate-shimmer-slide bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none" />

        {/* Top row: 2 finder patterns + timing line */}
        <div className="flex items-start justify-between w-full">
          {/* Top-Left Finder */}
          <div className="w-12 h-12 rounded-xl border-[3px] border-blue-500/50 bg-blue-50/50 flex items-center justify-center p-1.5 shadow-2xs">
            <div className="w-5 h-5 rounded-md bg-blue-600/70" />
          </div>

          {/* Top Timing line simulation */}
          <div className="flex-1 px-3 pt-4 flex items-center justify-center gap-1.5 opacity-60">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          </div>

          {/* Top-Right Finder */}
          <div className="w-12 h-12 rounded-xl border-[3px] border-blue-500/50 bg-blue-50/50 flex items-center justify-center p-1.5 shadow-2xs">
            <div className="w-5 h-5 rounded-md bg-blue-600/70" />
          </div>
        </div>

        {/* Middle data matrix blocks simulation */}
        <div className="w-full my-auto px-1 grid grid-cols-6 gap-1.5 opacity-70">
          <div className="h-2 rounded bg-slate-300/80 col-span-2 animate-pulse" />
          <div className="h-2 rounded bg-indigo-300/80 col-span-1" />
          <div className="h-2 rounded bg-slate-200 col-span-3" />

          <div className="h-2 rounded bg-slate-200 col-span-1" />
          <div className="h-2 rounded bg-blue-300/80 col-span-3" />
          <div className="h-2 rounded bg-slate-300 col-span-2" />

          <div className="h-2 rounded bg-indigo-200 col-span-2" />
          <div className="h-2 rounded bg-slate-300 col-span-1" />
          <div className="h-2 rounded bg-blue-200 col-span-2" />
          <div className="h-2 rounded bg-slate-200 col-span-1" />
        </div>

        {/* Bottom row: Bottom-Left Finder + bottom data dots */}
        <div className="flex items-end justify-between w-full">
          {/* Bottom-Left Finder */}
          <div className="w-12 h-12 rounded-xl border-[3px] border-blue-500/50 bg-blue-50/50 flex items-center justify-center p-1.5 shadow-2xs">
            <div className="w-5 h-5 rounded-md bg-blue-600/70" />
          </div>

          {/* Bottom alignment pattern placeholder */}
          <div className="flex-1 px-3 pb-1 flex flex-col items-center justify-center gap-1.5">
            <div className="w-7 h-7 rounded-lg border-2 border-slate-300 bg-slate-100 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-sm bg-slate-400" />
            </div>
            <div className="w-16 h-1.5 rounded-full bg-slate-200/80" />
          </div>

          {/* Bottom-Right micro blocks */}
          <div className="w-12 h-12 flex flex-col justify-end items-end gap-1.5 pb-1">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-300/80" />
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" />
            </div>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-sm bg-blue-400/80" />
            </div>
          </div>
        </div>

        {/* Center overlay badge with pulse */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-md border border-slate-200/80 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
            <span className="text-[11px] font-bold tracking-tight text-slate-700">
              {label}
            </span>
          </div>
        </div>
      </div>

      {size && (
        <span className="mt-3 text-[11px] font-mono font-medium text-slate-400">
          Target: {size}×{size}px
        </span>
      )}
    </div>
  );
};
