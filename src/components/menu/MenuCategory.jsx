import React from 'react';

export const MenuCategory = ({ label }) => (
  <div className="mt-6 flex items-center gap-3">
    <div className="h-px flex-1 bg-[#2a2a2a]" />
    <h3 className="text-sm font-semibold uppercase tracking-wide text-[#6b6b6b]">
      {label}
    </h3>
    <div className="h-px flex-1 bg-[#2a2a2a]" />
  </div>
);
