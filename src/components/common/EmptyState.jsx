import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button.jsx';
import { cn } from '../ui/ui.js';

function EmptyIllustration({ className }) {
  return (
    <svg
      viewBox="0 0 240 160"
      role="img"
      aria-label="Empty state illustration"
      className={cn('h-40 w-auto text-white', className)}
    >
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3a3a" stopOpacity="0.2" />
          <stop offset="1" stopColor="#0a0a0a" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <rect x="18" y="18" width="204" height="124" rx="24" fill="url(#bg)" stroke="#2a2a2a" />
      <path
        d="M66 74c0-6 5-11 11-11h86c6 0 11 5 11 11v44c0 6-5 11-11 11H77c-6 0-11-5-11-11V74Z"
        fill="#111111"
        stroke="#2a2a2a"
      />
      <path
        d="M84 60c0-10 8-18 18-18h36c10 0 18 8 18 18"
        fill="none"
        stroke="#111827"
        strokeOpacity="0.18"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="96" cy="92" r="6" fill="#6b6b6b" fillOpacity="0.55" />
      <circle cx="120" cy="92" r="6" fill="#2a2a2a" fillOpacity="0.5" />
      <circle cx="144" cy="92" r="6" fill="#2a2a2a" fillOpacity="0.5" />
      <path
        d="M92 115h56"
        stroke="#111827"
        strokeOpacity="0.12"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  secondaryLabel,
  secondaryTo,
  className
}) {
  return (
    <div className={cn('mx-auto max-w-xl py-6', className)}>
      <div className="rounded-3xl border border-[#2a2a2a] bg-[#111111]/80 p-6 text-center shadow-sm ring-1 ring-white/5 backdrop-blur sm:p-10">
        <div className="mx-auto flex justify-center">
          <EmptyIllustration />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-white sm:text-xl">{title}</h3>
        {description ? <p className="mt-1 text-sm text-[#a1a1a1]">{description}</p> : null}

        <div className="mt-6 grid gap-3 sm:flex sm:justify-center">
          {actionLabel && actionTo ? (
            <Link to={actionTo} className="w-full sm:w-auto">
              <Button className="h-11 w-full rounded-xl sm:w-auto">{actionLabel}</Button>
            </Link>
          ) : null}
          {secondaryLabel && secondaryTo ? (
            <Link to={secondaryTo} className="w-full sm:w-auto">
              <Button variant="outline" className="h-11 w-full rounded-xl sm:w-auto">
                {secondaryLabel}
              </Button>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

