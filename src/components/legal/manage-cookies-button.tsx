'use client';

import { Settings2 } from 'lucide-react';

export function ManageCookiesButton() {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
    }
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-sm cursor-pointer"
    >
      <Settings2 className="h-4 w-4" />
      <span>Manage Cookie Preferences</span>
    </button>
  );
}
