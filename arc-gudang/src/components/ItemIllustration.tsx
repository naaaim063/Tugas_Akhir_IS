import React from 'react';
import { IllustrationType } from '../types/warehouse';

export default function ItemIllustration({ type }: { type: IllustrationType }) {
  if (type === 'rack') {
    return (
      <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
        <path d="M20 95V25M55 95V25M95 95V25" stroke="#09142B" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 40H95M20 65H95M20 90H95" stroke="#2563EB" strokeWidth="3" />
        <rect x="26" y="26" width="22" height="12" rx="2" fill="#2563EB" />
        <rect x="62" y="26" width="26" height="12" rx="2" fill="#09142B" />
        <rect x="26" y="51" width="24" height="12" rx="2" fill="#60A5FA" />
        <rect x="62" y="51" width="24" height="12" rx="2" fill="#2563EB" />
        <rect x="26" y="76" width="26" height="12" rx="2" fill="#09142B" />
      </svg>
    );
  }
  if (type === 'cold') {
    return (
      <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
        <path d="M25 35L60 18L95 35V82L60 100L25 82V35Z" fill="#FFFFFF" stroke="#09142B" strokeWidth="2.5" />
        <path d="M60 18V100M25 35L60 52L95 35" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="14" fill="#EEF4FF" stroke="#2563EB" strokeWidth="2" />
        <path d="M60 50V70M51 55L69 65M69 55L51 65" stroke="#09142B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'agv') {
    return (
      <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
        <rect x="22" y="64" width="76" height="24" rx="6" fill="#09142B" />
        <rect x="30" y="42" width="60" height="22" rx="4" fill="#2563EB" />
        <rect x="38" y="26" width="44" height="16" rx="2" fill="#FFFFFF" stroke="#09142B" strokeWidth="2" />
        <circle cx="38" cy="90" r="8" fill="#60A5FA" stroke="#09142B" strokeWidth="2" />
        <circle cx="82" cy="90" r="8" fill="#60A5FA" stroke="#09142B" strokeWidth="2" />
        <path d="M52 53H68" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
      <rect x="30" y="26" width="12" height="72" rx="3" fill="#09142B" />
      <rect x="78" y="26" width="12" height="72" rx="3" fill="#09142B" />
      <path d="M30 26H90" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" />
      <path d="M48 56C54 49 66 49 72 56" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M53 64C57 60 63 60 67 64" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="73" r="4" fill="#09142B" />
    </svg>
  );
}