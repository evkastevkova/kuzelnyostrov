import React from 'react';
import { ArtworkId } from '../types/game';

interface ItemArtworkProps {
  id: ArtworkId;
  className?: string;
}

export const ItemArtwork: React.FC<ItemArtworkProps> = ({ id, className = 'w-16 h-16' }) => {
  switch (id) {
    case 'auto':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M16 58 L26 35 C28 31 32 29 37 29 H63 C68 29 72 31 74 35 L84 58 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="10" y="54" width="80" height="20" rx="9" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.5" />
          <path d="M31 36 H67 L73 52 H25 Z" fill="#BAE6FD" stroke="#7F1D1D" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="49" y1="36" x2="49" y2="52" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="29" cy="74" r="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="29" cy="74" r="4.5" fill="#E2E8F0" />
          <circle cx="71" cy="74" r="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="71" cy="74" r="4.5" fill="#E2E8F0" />
          <circle cx="83" cy="63" r="4" fill="#FDE047" />
        </svg>
      );
    case 'babika':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="25" cy="28" r="10" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <circle cx="75" cy="28" r="10" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <circle cx="33" cy="23" r="4" fill="#F472B6" />
          <circle cx="67" cy="23" r="4" fill="#F472B6" />
          <path d="M24 62 L38 56 M76 62 L62 56" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
          <line x1="42" y1="80" x2="42" y2="91" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <line x1="58" y1="80" x2="58" y2="91" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="40" cy="92" rx="6" ry="3.5" fill="#EC4899" />
          <ellipse cx="60" cy="92" rx="6" ry="3.5" fill="#EC4899" />
          <circle cx="50" cy="33" r="17" fill="#FDE68A" stroke="#78350F" strokeWidth="3" />
          <path d="M33 29 C36 15 64 15 67 29 C59 22 41 22 33 29 Z" fill="#92400E" />
          <circle cx="43" cy="33" r="2.6" fill="#1E293B" />
          <circle cx="57" cy="33" r="2.6" fill="#1E293B" />
          <circle cx="39" cy="38" r="3" fill="#FDA4AF" />
          <circle cx="61" cy="38" r="3" fill="#FDA4AF" />
          <path d="M44 41 Q50 46 56 41" fill="none" stroke="#BE123C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 51 L64 51 L74 82 L26 82 Z" fill="#EC4899" stroke="#831843" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="64" r="4.5" fill="#FDE047" />
        </svg>
      );
    case 'cibula':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M48 28 Q42 14 36 10 M50 28 Q50 12 52 8 M52 28 Q59 14 64 11" fill="none" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 26 C68 34 78 52 74 70 C70 84 60 88 50 88 C40 88 30 84 26 70 C22 52 32 34 50 26 Z" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <path d="M50 29 C59 42 62 66 50 86" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M50 29 C41 42 38 66 50 86" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        </svg>
      );
    case 'ceresna':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M34 62 Q42 32 54 18 Q62 34 68 62" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M54 18 Q68 12 74 22 Q62 28 54 18 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="33" cy="68" r="16" fill="#E11D48" stroke="#881337" strokeWidth="3.5" />
          <circle cx="67" cy="68" r="16" fill="#E11D48" stroke="#881337" strokeWidth="3.5" />
          <circle cx="28" cy="62" r="4" fill="#FDA4AF" />
          <circle cx="62" cy="62" r="4" fill="#FDA4AF" />
        </svg>
      );
    case 'dom':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="64" y="20" width="11" height="18" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <rect x="20" y="46" width="60" height="40" rx="4" fill="#FEF3C7" stroke="#78350F" strokeWidth="3.5" />
          <path d="M12 48 L50 16 L88 48 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="42" y="58" width="16" height="28" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <circle cx="54" cy="72" r="2.2" fill="#FDE047" />
          <rect x="26" y="56" width="11" height="12" rx="2" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2.5" />
          <rect x="63" y="56" width="11" height="12" rx="2" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2.5" />
        </svg>
      );
    case 'slon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Body + legs */}
          <rect x="24" y="62" width="12" height="22" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <rect x="42" y="62" width="12" height="22" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <ellipse cx="42" cy="54" rx="26" ry="20" fill="#CBD5E1" stroke="#334155" strokeWidth="3" />
          {/* Tail */}
          <path d="M16 54 Q10 62 14 70" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          {/* Head & big ear */}
          <circle cx="64" cy="42" r="18" fill="#CBD5E1" stroke="#334155" strokeWidth="3" />
          <ellipse cx="52" cy="42" rx="11" ry="15" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <circle cx="70" cy="38" r="2.8" fill="#0F172A" />
          {/* Trunk & tusk */}
          <path d="M78 46 Q92 52 84 68 Q79 74 75 68" fill="none" stroke="#94A3B8" strokeWidth="9" strokeLinecap="round" />
          <path d="M72 52 Q80 58 84 52" fill="none" stroke="#FFFBEB" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'furik':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Handle & frame */}
          <path d="M12 36 L34 50 L72 62" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M36 52 L30 78 L42 78 L46 58" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Green bucket */}
          <path d="M26 38 L78 36 L70 60 L34 54 Z" fill="#22C55E" stroke="#14532D" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Red handle grip */}
          <line x1="10" y1="34" x2="18" y2="40" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          {/* Big front wheel */}
          <circle cx="76" cy="70" r="13" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="76" cy="70" r="5" fill="#E2E8F0" />
        </svg>
      );
    case 'gombik':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="4" />
          <circle cx="50" cy="50" r="24" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2.5" />
          <circle cx="42" cy="42" r="4" fill="#1E3A8A" />
          <circle cx="58" cy="42" r="4" fill="#1E3A8A" />
          <circle cx="42" cy="58" r="4" fill="#1E3A8A" />
          <circle cx="58" cy="58" r="4" fill="#1E3A8A" />
        </svg>
      );
    case 'hrib':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M38 50 L34 82 C34 87 66 87 66 82 L62 50 Z" fill="#FEF3C7" stroke="#78350F" strokeWidth="3.5" />
          <path d="M14 54 C14 22 86 22 86 54 Z" fill="#B45309" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="38" cy="36" rx="6" ry="3.5" fill="#FDE68A" opacity="0.65" />
          <ellipse cx="62" cy="40" rx="5" ry="3" fill="#FDE68A" opacity="0.65" />
          <path d="M26 84 Q50 76 74 84" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'ihla':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Spool of thread */}
          <rect x="16" y="54" width="24" height="30" rx="3" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <rect x="13" y="50" width="30" height="6" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <rect x="13" y="82" width="30" height="6" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          {/* Thread to needle */}
          <path d="M36 58 Q56 42 74 26 Q88 38 72 62" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          {/* Shiny needle */}
          <path d="M40 80 L80 20" stroke="#94A3B8" strokeWidth="6.5" strokeLinecap="round" />
          <ellipse cx="76" cy="26" rx="3" ry="6" transform="rotate(34 76 26)" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
        </svg>
      );
    case 'jablko':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 26 Q52 14 58 10" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M52 22 Q68 12 72 24 Q60 30 52 22 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <path d="M50 28 C66 22 82 36 78 60 C74 82 60 88 50 84 C40 88 26 82 22 60 C18 36 34 22 50 28 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3.5" />
          <ellipse cx="36" cy="44" rx="5" ry="9" transform="rotate(-20 36 44)" fill="#FCA5A5" opacity="0.8" />
        </svg>
      );
    case 'kvet':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <line x1="50" y1="50" x2="50" y2="88" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 74 Q68 64 68 76 Q58 84 50 74 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="50" cy="24" r="12" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <circle cx="70" cy="38" r="12" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <circle cx="62" cy="58" r="12" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <circle cx="38" cy="58" r="12" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <circle cx="30" cy="38" r="12" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <circle cx="50" cy="42" r="12" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
        </svg>
      );
    case 'liska':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Bushy tail */}
          <path d="M62 72 Q90 66 86 44 Q74 44 64 62 Z" fill="#F97316" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
          <path d="M80 49 Q88 45 86 54 Q80 56 77 52 Z" fill="#FFF7ED" />
          {/* Body */}
          <ellipse cx="48" cy="68" rx="18" ry="16" fill="#EA580C" stroke="#7C2D12" strokeWidth="3" />
          <ellipse cx="48" cy="70" rx="9" ry="12" fill="#FFF7ED" />
          {/* Ears & Head */}
          <path d="M24 18 L38 34 L20 40 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
          <path d="M72 18 L58 34 L76 40 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
          <path d="M22 38 C22 24 74 24 74 38 C74 56 56 66 48 66 C40 66 22 56 22 38 Z" fill="#F97316" stroke="#7C2D12" strokeWidth="3" />
          <path d="M25 46 Q48 54 48 66 Q28 60 25 46 Z" fill="#FFF7ED" />
          <path d="M71 46 Q48 54 48 66 Q68 60 71 46 Z" fill="#FFF7ED" />
          <circle cx="38" cy="40" r="3" fill="#1E293B" />
          <circle cx="58" cy="40" r="3" fill="#1E293B" />
          <circle cx="48" cy="62" r="4" fill="#1E293B" />
        </svg>
      );
    case 'medved':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="28" cy="28" r="11" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          <circle cx="72" cy="28" r="11" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          <circle cx="50" cy="54" r="28" fill="#B45309" stroke="#451A03" strokeWidth="3.5" />
          <ellipse cx="50" cy="62" rx="13" ry="10" fill="#FDE68A" />
          <circle cx="40" cy="46" r="3.2" fill="#1E293B" />
          <circle cx="60" cy="46" r="3.2" fill="#1E293B" />
          <ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#1E293B" />
          <path d="M44 66 Q50 71 56 66" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'noznice':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M36 62 L76 20" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
          <path d="M64 62 L24 20" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" />
          <circle cx="50" cy="46" r="3.5" fill="#334155" />
          <circle cx="30" cy="72" r="12" fill="none" stroke="#EF4444" strokeWidth="6" />
          <circle cx="70" cy="72" r="12" fill="none" stroke="#EF4444" strokeWidth="6" />
        </svg>
      );
    case 'ovca':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <line x1="36" y1="70" x2="36" y2="88" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <line x1="64" y1="70" x2="64" y2="88" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <circle cx="34" cy="36" r="16" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="66" cy="36" r="16" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="50" cy="26" r="16" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="28" cy="54" r="15" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="72" cy="54" r="15" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="50" cy="60" r="18" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <ellipse cx="28" cy="44" rx="7" ry="4" transform="rotate(-25 28 44)" fill="#334155" />
          <ellipse cx="72" cy="44" rx="7" ry="4" transform="rotate(25 72 44)" fill="#334155" />
          <ellipse cx="50" cy="50" rx="15" ry="17" fill="#334155" />
          <circle cx="44" cy="46" r="2.8" fill="#FFFFFF" />
          <circle cx="56" cy="46" r="2.8" fill="#FFFFFF" />
        </svg>
      );
    case 'pes':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Wagging tail */}
          <path d="M68 68 Q88 58 84 44" fill="none" stroke="#D97706" strokeWidth="7" strokeLinecap="round" />
          {/* Body & paws */}
          <ellipse cx="50" cy="68" rx="20" ry="18" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="38" cy="84" rx="7" ry="4.5" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
          <ellipse cx="62" cy="84" rx="7" ry="4.5" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
          {/* Red collar */}
          <path d="M36 56 Q50 62 64 56" fill="none" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="61" r="3.5" fill="#FACC15" />
          {/* Floppy ears & Head */}
          <ellipse cx="26" cy="40" rx="8" ry="16" transform="rotate(14 26 40)" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="74" cy="40" rx="8" ry="16" transform="rotate(-14 74 40)" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="50" cy="38" r="20" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
          <circle cx="42" cy="34" r="3" fill="#1E293B" />
          <circle cx="58" cy="34" r="3" fill="#1E293B" />
          <ellipse cx="50" cy="43" rx="5.5" ry="4" fill="#1E293B" />
          <path d="M46 49 Q50 56 54 49" fill="#F43F5E" stroke="#78350F" strokeWidth="2" />
        </svg>
      );
    case 'pnik':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Grass base */}
          <ellipse cx="50" cy="84" rx="34" ry="8" fill="#86EFAC" />
          {/* Tree stump roots & trunk */}
          <path d="M22 82 Q28 66 28 38 L72 38 Q72 66 78 82 Q62 78 50 82 Q38 78 22 82 Z" fill="#B45309" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Bark grooves */}
          <line x1="38" y1="48" x2="36" y2="74" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="52" y1="52" x2="52" y2="76" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="63" y1="48" x2="65" y2="73" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          {/* Top wood cut with rings */}
          <ellipse cx="50" cy="38" rx="22" ry="9" fill="#FDE68A" stroke="#78350F" strokeWidth="3.5" />
          <ellipse cx="50" cy="38" rx="14" ry="5" fill="none" stroke="#D97706" strokeWidth="2" />
          <ellipse cx="50" cy="38" rx="6" ry="2.2" fill="none" stroke="#D97706" strokeWidth="2" />
          {/* Little sprout leaf */}
          <path d="M72 58 Q86 48 86 38 Q72 40 72 58 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
        </svg>
      );
    case 'rak':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Legs */}
          <path d="M26 58 L14 66 M26 66 L14 76 M74 58 L86 66 M74 66 L86 76" stroke="#991B1B" strokeWidth="4" strokeLinecap="round" />
          {/* Claws */}
          <circle cx="24" cy="28" r="10" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" />
          <circle cx="76" cy="28" r="10" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" />
          <line x1="28" y1="36" x2="36" y2="52" stroke="#991B1B" strokeWidth="4.5" />
          <line x1="72" y1="36" x2="64" y2="52" stroke="#991B1B" strokeWidth="4.5" />
          {/* Shell */}
          <ellipse cx="50" cy="60" rx="24" ry="17" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3.5" />
          <circle cx="42" cy="54" r="3" fill="#0F172A" />
          <circle cx="58" cy="54" r="3" fill="#0F172A" />
          <path d="M42 64 Q50 69 58 64" fill="none" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'slnko':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="10"
              x2="50"
              y2="20"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="24" fill="#FACC15" stroke="#D97706" strokeWidth="3.5" />
          <circle cx="42" cy="46" r="2.8" fill="#78350F" />
          <circle cx="58" cy="46" r="2.8" fill="#78350F" />
          <path d="M43 56 Q50 62 57 56" fill="none" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'sal':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M22 28 C22 20 78 20 78 28 L78 44 C78 50 22 50 22 44 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3.5" />
          <path d="M48 44 L68 44 L76 80 L54 80 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="58" y1="80" x2="58" y2="88" stroke="#0369A1" strokeWidth="3" />
          <line x1="65" y1="80" x2="65" y2="88" stroke="#0369A1" strokeWidth="3" />
          <line x1="72" y1="80" x2="72" y2="88" stroke="#0369A1" strokeWidth="3" />
        </svg>
      );
    case 'traktor':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="24" y="24" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#14532D" strokeWidth="3" />
          <rect x="20" y="48" width="60" height="20" rx="5" fill="#22C55E" stroke="#14532D" strokeWidth="3.5" />
          <rect x="64" y="34" width="7" height="14" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="2" />
          <circle cx="34" cy="70" r="15" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="34" cy="70" r="6" fill="#FACC15" />
          <circle cx="72" cy="74" r="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="72" cy="74" r="4" fill="#FACC15" />
        </svg>
      );
    case 'ulita':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Snail body & head */}
          <path d="M16 74 C16 64 38 64 56 64 L78 52 C84 52 88 58 84 68 C78 78 58 80 16 74 Z" fill="#84CC16" stroke="#3F6212" strokeWidth="3" strokeLinejoin="round" />
          <line x1="78" y1="52" x2="82" y2="38" stroke="#3F6212" strokeWidth="3" strokeLinecap="round" />
          <line x1="84" y1="54" x2="90" y2="42" stroke="#3F6212" strokeWidth="3" strokeLinecap="round" />
          <circle cx="82" cy="36" r="3.5" fill="#1E293B" />
          <circle cx="90" cy="40" r="3.5" fill="#1E293B" />
          {/* Spiral shell */}
          <circle cx="44" cy="48" r="24" fill="#FDBA74" stroke="#9A3412" strokeWidth="3.5" />
          <path d="M44 48 C44 41 53 41 53 48 C53 58 36 58 36 46 C36 33 58 33 60 48" fill="none" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'vlak':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="16" y="38" width="68" height="32" rx="6" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3.5" />
          <rect x="54" y="22" width="24" height="18" rx="3" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="3" />
          <rect x="24" y="24" width="10" height="14" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="30" cy="72" r="9" fill="#1E293B" />
          <circle cx="50" cy="72" r="9" fill="#1E293B" />
          <circle cx="70" cy="72" r="9" fill="#1E293B" />
        </svg>
      );
    case 'zvon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 18 C32 18 28 42 24 62 L18 72 L82 72 L76 62 C72 42 68 18 50 18 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="50" cy="78" r="7" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
        </svg>
      );
    case 'zaba':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Lilypad */}
          <ellipse cx="50" cy="82" rx="36" ry="10" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          {/* Bent frog hind legs */}
          <ellipse cx="26" cy="70" rx="11" ry="8" transform="rotate(-25 26 70)" fill="#22C55E" stroke="#14532D" strokeWidth="3" />
          <ellipse cx="74" cy="70" rx="11" ry="8" transform="rotate(25 74 70)" fill="#22C55E" stroke="#14532D" strokeWidth="3" />
          {/* Frog body */}
          <ellipse cx="50" cy="60" rx="23" ry="18" fill="#4ADE80" stroke="#14532D" strokeWidth="3" />
          <ellipse cx="50" cy="64" rx="15" ry="11" fill="#DCFCE7" />
          {/* Front feet */}
          <path d="M38 66 L36 80 M62 66 L64 80" stroke="#14532D" strokeWidth="4.5" strokeLinecap="round" />
          {/* Big frog eyes on top */}
          <circle cx="37" cy="34" r="10" fill="#4ADE80" stroke="#14532D" strokeWidth="3" />
          <circle cx="63" cy="34" r="10" fill="#4ADE80" stroke="#14532D" strokeWidth="3" />
          <circle cx="37" cy="34" r="5" fill="#FFFFFF" />
          <circle cx="63" cy="34" r="5" fill="#FFFFFF" />
          <circle cx="38" cy="34" r="2.8" fill="#0F172A" />
          <circle cx="62" cy="34" r="2.8" fill="#0F172A" />
          {/* Wide happy smile */}
          <path d="M35 50 Q50 60 65 50" fill="none" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="33" cy="48" r="3" fill="#FDA4AF" />
          <circle cx="67" cy="48" r="3" fill="#FDA4AF" />
        </svg>
      );
    case 'jahoda':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M34 26 L50 34 L66 26 L56 20 L44 20 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <path d="M26 38 C24 62 42 84 50 86 C58 84 76 62 74 38 C72 28 28 28 26 38 Z" fill="#E11D48" stroke="#881337" strokeWidth="3.5" />
          <circle cx="42" cy="46" r="2" fill="#FEF08A" />
          <circle cx="58" cy="46" r="2" fill="#FEF08A" />
          <circle cx="50" cy="58" r="2" fill="#FEF08A" />
          <circle cx="42" cy="68" r="2" fill="#FEF08A" />
          <circle cx="58" cy="68" r="2" fill="#FEF08A" />
        </svg>
      );
    case 'cucoriedka':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="54" r="26" fill="#4F46E5" stroke="#1E1B4B" strokeWidth="3.5" />
          <path d="M40 30 L50 22 L60 30 L54 34 L46 34 Z" fill="#312E81" />
          <circle cx="40" cy="44" r="5" fill="#A5B4FC" opacity="0.7" />
        </svg>
      );
    case 'mrkva':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M44 28 Q38 12 32 14 M50 28 Q50 10 52 10 M56 28 Q64 12 70 16" fill="none" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M34 32 C34 26 66 26 66 32 L54 84 C52 88 48 88 46 84 Z" fill="#F97316" stroke="#9A3412" strokeWidth="3.5" />
          <line x1="40" y1="46" x2="52" y2="46" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="44" y1="60" x2="55" y2="60" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'banan':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M24 68 C46 80 78 60 76 24 C70 46 46 62 24 68 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case 'hruska':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <line x1="50" y1="22" x2="53" y2="12" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 22 C62 22 64 42 70 52 C78 66 70 86 50 86 C30 86 22 66 30 52 C36 42 38 22 50 22 Z" fill="#A3E635" stroke="#3F6212" strokeWidth="3.5" />
        </svg>
      );
    case 'minca':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="30" fill="#FACC15" stroke="#B45309" strokeWidth="4" />
          <circle cx="50" cy="50" r="21" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
          <path d="M50 34 L54 44 L65 44 L56 51 L59 62 L50 55 L41 62 L44 51 L35 44 L46 44 Z" fill="#D97706" />
        </svg>
      );
    case 'musla':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 76 L20 52 C16 32 32 22 50 22 C68 22 84 32 80 52 Z" fill="#FBCFE8" stroke="#9D174D" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="50" y1="74" x2="50" y2="24" stroke="#DB2777" strokeWidth="2.5" />
          <line x1="50" y1="74" x2="34" y2="30" stroke="#DB2777" strokeWidth="2.5" />
          <line x1="50" y1="74" x2="66" y2="30" stroke="#DB2777" strokeWidth="2.5" />
        </svg>
      );
    case 'sova':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="50" cy="56" rx="26" ry="28" fill="#A16207" stroke="#451A03" strokeWidth="3.5" />
          <circle cx="39" cy="44" r="10" fill="#FEF3C7" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="61" cy="44" r="10" fill="#FEF3C7" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="39" cy="44" r="4" fill="#0F172A" />
          <circle cx="61" cy="44" r="4" fill="#0F172A" />
          <path d="M46 52 L54 52 L50 60 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
        </svg>
      );
    case 'zajac':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="38" cy="26" rx="8" ry="20" transform="rotate(-10 38 26)" fill="#FDE68A" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="62" cy="26" rx="8" ry="20" transform="rotate(10 62 26)" fill="#FDE68A" stroke="#78350F" strokeWidth="3" />
          <circle cx="50" cy="60" r="24" fill="#FEF3C7" stroke="#78350F" strokeWidth="3.5" />
          <circle cx="41" cy="55" r="3" fill="#1E293B" />
          <circle cx="59" cy="55" r="3" fill="#1E293B" />
          <circle cx="50" cy="63" r="3.5" fill="#F43F5E" />
        </svg>
      );
    case 'papagaj':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Colorful macaw tail feathers */}
          <path d="M34 68 L18 92 L28 94 L40 72 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M38 70 L28 95 L37 96 L45 72 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" strokeLinejoin="round" />
          <path d="M42 71 L37 94 L45 94 L48 72 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />

          {/* Wooden perch branch & leaf */}
          <path d="M14 80 Q50 76 86 79" stroke="#78350F" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M14 79 Q50 75 86 78" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M78 77 Q86 68 92 73 Q86 80 78 77 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Crest feathers & pirate bandana knot */}
          <path d="M44 21 Q38 11 45 10 Q48 15 49 20 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M49 20 Q48 9 55 11 Q54 16 53 20 Z" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M35 25 L20 20 L25 27 L19 32 L34 30 Z" fill="#1E293B" stroke="#020617" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Parrot body */}
          <path
            d="M35 33 C35 19, 59 18, 63 34 C67 48, 66 72, 49 75 C33 76, 29 54, 35 33 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Pirate bandana headband */}
          <path
            d="M34 31 C36 18, 59 17, 62 29 Q48 25 34 31 Z"
            fill="#1E293B"
            stroke="#020617"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="53" cy="23.5" r="2.2" fill="#FACC15" />
          <circle cx="42" cy="24.5" r="1.4" fill="#F8FAFC" />

          {/* White macaw face patch */}
          <path
            d="M46 28 C54 25, 62 29, 61 39 C58 44, 48 44, 45 38 C43 34, 44 30, 46 28 Z"
            fill="#FFFBEB"
            stroke="#991B1B"
            strokeWidth="1.6"
          />

          {/* Expressive eye & cheek */}
          <circle cx="53" cy="34" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="54.2" cy="34" r="2.4" fill="#0F172A" />
          <circle cx="55" cy="32.8" r="1" fill="#FFFFFF" />
          <ellipse cx="49" cy="40" rx="2.6" ry="1.5" fill="#FDA4AF" opacity="0.8" />

          {/* Curved hooked parrot beak */}
          <path
            d="M60 39 Q69 39 70 44 Q64 47 58 43 Z"
            fill="#D97706"
            stroke="#78350F"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M60 30 C71 29, 80 34, 77 45 C74 42, 70 40, 60 40 Z"
            fill="#FBBF24"
            stroke="#78350F"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="63" cy="33.5" r="1.1" fill="#78350F" />

          {/* Multicolored tropical wing */}
          <path
            d="M31 54 C27 66, 32 76, 44 74 C49 69, 49 58, 43 51 Z"
            fill="#0284C7"
            stroke="#0C4A6E"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M32 49 C29 57, 34 65, 45 63 C48 57, 46 50, 40 46 Z"
            fill="#FACC15"
            stroke="#854D0E"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M34 45 C31 50, 35 55, 44 54 C46 49, 43 43, 37 42 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Gripping claws on perch */}
          <path d="M43 74 L41 80 M46 74 L46 81 M49 74 L51 80" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M55 74 L53 80 M58 74 L58 81 M61 74 L63 80" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'bubko':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M28 24 L36 36 M72 24 L64 36" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" />
          <rect x="24" y="30" width="52" height="52" rx="24" fill="#14B8A6" stroke="#115E59" strokeWidth="3.5" />
          <circle cx="40" cy="48" r="5" fill="#FFFFFF" />
          <circle cx="60" cy="48" r="5" fill="#FFFFFF" />
          <circle cx="40" cy="48" r="2.5" fill="#0F172A" />
          <circle cx="60" cy="48" r="2.5" fill="#0F172A" />
          <path d="M38 64 Q50 74 62 64" fill="none" stroke="#115E59" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'lod':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <line x1="50" y1="20" x2="50" y2="62" stroke="#78350F" strokeWidth="4" />
          <path d="M52 22 L76 52 L52 52 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20 62 L80 62 L68 80 L32 80 Z" fill="#B45309" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case 'pav':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Fanned tail feathers */}
          <path d="M12 60 C12 20 88 20 88 60 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3" />
          <circle cx="24" cy="46" r="6" fill="#22C55E" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="38" cy="32" r="6" fill="#22C55E" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="50" cy="26" r="6" fill="#22C55E" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="62" cy="32" r="6" fill="#22C55E" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="76" cy="46" r="6" fill="#22C55E" stroke="#FACC15" strokeWidth="2.5" />
          {/* Body + head */}
          <ellipse cx="50" cy="70" rx="13" ry="18" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" />
          <rect x="46" y="46" width="8" height="16" fill="#1D4ED8" />
          <circle cx="50" cy="46" r="8" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.5" />
          <path d="M48 48 L52 48 L50 54 Z" fill="#F59E0B" />
        </svg>
      );
    case 'babatko':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="38" r="20" fill="#FDE68A" stroke="#78350F" strokeWidth="3" />
          <path d="M44 19 Q50 10 56 19" fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          <circle cx="43" cy="36" r="3" fill="#1E293B" />
          <circle cx="57" cy="36" r="3" fill="#1E293B" />
          {/* Pacifier (cumlík) */}
          <circle cx="50" cy="47" r="5" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
          <circle cx="50" cy="49" r="3" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Baby swaddle */}
          <path d="M26 58 C26 52 74 52 74 58 L70 86 L30 86 Z" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'datel':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="66" y="14" width="18" height="74" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          <ellipse cx="44" cy="54" rx="17" ry="22" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <ellipse cx="42" cy="56" rx="9" ry="14" fill="#F8FAFC" />
          <path d="M32 24 C36 16 54 16 54 28 L34 32 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <path d="M52 34 L70 31 L52 40 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <circle cx="46" cy="33" r="3" fill="#FFFFFF" />
        </svg>
      );
    case 'bryndza':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M18 52 C18 78 82 78 82 52 Z" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
          <path d="M24 52 C24 32 76 32 76 52 Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
          <circle cx="42" cy="44" r="4" fill="#FEF3C7" />
          <circle cx="58" cy="46" r="5" fill="#FEF3C7" />
          <path d="M38 36 L62 36" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'dzus':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M56 32 L68 12 L78 14" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 32 L70 32 L64 84 L36 84 Z" fill="#F97316" stroke="#9A3412" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="30" y="32" width="40" height="10" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
          <circle cx="50" cy="60" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        </svg>
      );
    case 'egres':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M48 24 Q50 12 62 16" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="50" cy="56" rx="26" ry="30" fill="#84CC16" stroke="#3F6212" strokeWidth="3.5" />
          <path d="M50 26 C40 44 40 70 50 86" fill="none" stroke="#4D7C0F" strokeWidth="2.5" />
          <path d="M50 26 C60 44 60 70 50 86" fill="none" stroke="#4D7C0F" strokeWidth="2.5" />
        </svg>
      );
    case 'krem':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M30 56 L70 56 L62 84 L38 84 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M26 56 C24 38 40 36 50 22 C60 36 76 38 74 56 Z" fill="#FBCFE8" stroke="#9D174D" strokeWidth="3.5" />
          <circle cx="50" cy="20" r="6" fill="#E11D48" />
        </svg>
      );
    case 'chlieb':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M16 62 C16 30 84 30 84 62 L80 76 L20 76 Z" fill="#D97706" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M34 44 L42 52 M50 42 L58 50 M64 46 L70 52" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'klzacka':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <line x1="22" y1="26" x2="22" y2="82" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <line x1="22" y1="42" x2="34" y2="42" stroke="#475569" strokeWidth="4" />
          <line x1="22" y1="60" x2="34" y2="60" stroke="#475569" strokeWidth="4" />
          <path d="M26 26 L44 26 C50 48 64 68 84 74 L84 82 C60 76 44 54 34 32 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'lad':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="22" y="24" width="56" height="56" rx="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" />
          <path d="M34 36 L48 36 M34 36 L34 50" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <path d="M56 64 L66 54" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'macka':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Curled cat tail */}
          <path d="M68 74 Q88 68 82 52" fill="none" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
          {/* Sitting body */}
          <ellipse cx="50" cy="70" rx="18" ry="16" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3" />
          {/* Ears & Head */}
          <path d="M26 18 L40 32 L24 38 Z" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
          <path d="M74 18 L60 32 L76 38 Z" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="42" r="20" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3" />
          <circle cx="42" cy="38" r="3" fill="#1E293B" />
          <circle cx="58" cy="38" r="3" fill="#1E293B" />
          <path d="M47 45 L53 45 L50 49 Z" fill="#F43F5E" />
          <line x1="22" y1="44" x2="35" y2="46" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="44" x2="65" y2="46" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'misa':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M16 42 C16 78 84 78 84 42 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="50" cy="42" rx="34" ry="8" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3" />
          <circle cx="50" cy="60" r="5" fill="#FACC15" />
        </svg>
      );
    case 'kon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Legs */}
          <line x1="30" y1="62" x2="28" y2="86" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="42" y1="64" x2="42" y2="86" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="58" y1="62" x2="60" y2="86" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
          {/* Tail */}
          <path d="M24 48 Q12 56 16 70" fill="none" stroke="#451A03" strokeWidth="5.5" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="44" cy="54" rx="22" ry="13" fill="#B45309" stroke="#451A03" strokeWidth="3" />
          {/* Neck & Head */}
          <path d="M54 48 L64 24 L82 32 L76 42 L64 40 L58 56 Z" fill="#B45309" stroke="#451A03" strokeWidth="3" strokeLinejoin="round" />
          <path d="M62 24 L66 15 L70 24 Z" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <circle cx="70" cy="30" r="2.5" fill="#0F172A" />
        </svg>
      );
    case 'gol':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M18 78 L18 28 L82 28 L82 78" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="34" y1="28" x2="34" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="50" y1="28" x2="50" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="66" y1="28" x2="66" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="50" cy="64" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <polygon points="50,56 56,61 54,68 46,68 44,61" fill="#0F172A" />
        </svg>
      );
    case 'stol':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="16" y="34" width="68" height="12" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <line x1="26" y1="46" x2="26" y2="82" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <line x1="74" y1="46" x2="74" y2="82" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'aquapark':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="12" y="64" width="76" height="20" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <path d="M22 22 C44 22 46 58 72 64" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
          <line x1="22" y1="22" x2="22" y2="64" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'vrba':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="44" y="48" width="12" height="36" rx="3" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          <path d="M22 52 C22 20 78 20 78 52" fill="#86EFAC" stroke="#15803D" strokeWidth="3" />
          <line x1="30" y1="36" x2="26" y2="70" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <line x1="50" y1="30" x2="50" y2="66" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="36" x2="74" y2="70" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'tava':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* 4 camel legs */}
          <line x1="28" y1="58" x2="26" y2="86" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="38" y1="58" x2="38" y2="86" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="54" y1="58" x2="54" y2="86" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="64" y1="58" x2="66" y2="86" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          {/* Two distinct humps + body */}
          <path d="M22 58 C22 44 30 28 38 38 C44 46 48 46 54 38 C62 28 68 44 68 58 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
          {/* Long camel neck & head */}
          <path d="M64 50 Q76 48 78 30 L88 32 L86 38 L78 38" fill="none" stroke="#F59E0B" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="84" cy="31" r="6" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="85" cy="30" r="1.8" fill="#0F172A" />
        </svg>
      );
    case 'ul':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="46" cy="34" rx="20" ry="11" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
          <ellipse cx="46" cy="52" rx="26" ry="13" fill="#FDE047" stroke="#A16207" strokeWidth="3" />
          <ellipse cx="46" cy="70" rx="24" ry="13" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
          <circle cx="46" cy="64" r="6" fill="#451A03" />
          {/* Little bee beside the hive */}
          <ellipse cx="80" cy="38" rx="9" ry="6" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
          <line x1="80" y1="32" x2="80" y2="44" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="77" cy="29" r="4" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.5" />
        </svg>
      );
    case 'kiwi':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="32" fill="#84CC16" stroke="#78350F" strokeWidth="5" />
          <circle cx="50" cy="50" r="10" fill="#FEF9C3" />
          <circle cx="36" cy="44" r="2.2" fill="#1E293B" />
          <circle cx="64" cy="44" r="2.2" fill="#1E293B" />
          <circle cx="50" cy="34" r="2.2" fill="#1E293B" />
          <circle cx="50" cy="66" r="2.2" fill="#1E293B" />
        </svg>
      );
    case 'xylofon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="16" y="28" width="12" height="52" rx="4" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <rect x="33" y="32" width="12" height="44" rx="4" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
          <rect x="50" y="36" width="12" height="36" rx="4" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <rect x="67" y="40" width="12" height="28" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.5" />
        </svg>
      );
    case 'syr':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M16 66 L54 24 L84 66 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="48" cy="54" r="6" fill="#D97706" />
          <circle cx="64" cy="58" r="4" fill="#D97706" />
          <circle cx="54" cy="40" r="4" fill="#D97706" />
        </svg>
      );
    case 'motyl':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="32" cy="40" rx="18" ry="16" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <ellipse cx="68" cy="40" rx="18" ry="16" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <ellipse cx="34" cy="64" rx="14" ry="12" fill="#FBBF24" stroke="#9D174D" strokeWidth="3" />
          <ellipse cx="66" cy="64" rx="14" ry="12" fill="#FBBF24" stroke="#9D174D" strokeWidth="3" />
          <rect x="46" y="28" width="8" height="48" rx="4" fill="#334155" />
        </svg>
      );
    case 'dracik':
      return <DragonCompanion accessories={[]} className={className} />;
  }
};

export const DragonCompanion: React.FC<{ accessories: string[]; className?: string }> = ({
  accessories,
  className = 'w-24 h-24',
}) => {
  const hasCrown = accessories.includes('forest_crown');
  const hasHat = accessories.includes('explorer_hat') && !hasCrown;
  const hasFlower = accessories.includes('flower_crown') && !hasHat && !hasCrown;
  const hasScarf = accessories.includes('golden_scarf');
  const hasCape = accessories.includes('star_cape');

  return (
    <svg viewBox="0 0 144 120" className={className} aria-label="Dráčik Iskierka">
      {/* Ground shadow */}
      <ellipse cx="64" cy="110" rx="34" ry="5" fill="#065F46" opacity="0.14" />

      {/* Optional starry cape behind body */}
      {hasCape && (
        <g>
          <path
            d="M54 58 C36 66, 22 86, 18 104 Q44 108 66 96 L64 62 Z"
            fill="#4F46E5"
            stroke="#312E81"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="88" r="2.2" fill="#FDE047" />
          <circle cx="46" cy="96" r="1.8" fill="#FDE047" />
        </g>
      )}

      {/* Back dragon wing */}
      <path
        d="M52 58 Q36 20 18 28 Q26 40 22 48 Q32 48 36 56 Q44 54 50 62 Z"
        fill="#D97706"
        stroke="#78350F"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Spiky dragon tail on left */}
      <path
        d="M35 84 L30 76 L41 80 Z"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M24 78 L18 69 L29 73 Z"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M46 84 C32 90, 20 82, 13 66 L19 63 C25 75, 34 80, 48 76 Z"
        fill="#10B981"
        stroke="#065F46"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M14 67 L4 58 L14 55 L20 62 Z"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Back leg */}
      <path
        d="M66 90 Q74 96 72 106 L82 106 Q84 94 74 88 Z"
        fill="#059669"
        stroke="#065F46"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M80 104 L86 106 L80 108 Z"
        fill="#FEF3C7"
        stroke="#065F46"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Dorsal spine plates */}
      <path
        d="M46 38 L37 32 L45 45 Z"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M44 49 L34 46 L43 57 Z"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M44 61 L33 61 L43 69 Z"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Dragon body */}
      <path
        d="M50 54 C40 66, 38 96, 58 100 C78 102, 86 84, 76 62 L70 52 Z"
        fill="#10B981"
        stroke="#065F46"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Ribbed belly scales */}
      <path
        d="M60 60 C68 68, 74 84, 64 98 C54 96, 52 78, 56 60 Z"
        fill="#FEF3C7"
        stroke="#D97706"
        strokeWidth="2"
      />
      <path
        d="M56 71 Q64 73 70 71 M55 81 Q64 83 70 81 M56 90 Q63 92 67 90"
        fill="none"
        stroke="#D97706"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Front dragon wing with ribs */}
      <path
        d="M48 64 Q26 30 10 38 Q22 50 16 62 Q28 58 32 68 Q40 62 46 70 Z"
        fill="#FBBF24"
        stroke="#065F46"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M48 64 Q30 42 12 38 M32 50 L18 60 M38 56 L32 66"
        fill="none"
        stroke="#065F46"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="11" cy="37" r="2.2" fill="#FEF3C7" stroke="#065F46" strokeWidth="1.4" />

      {/* Front leg and claws */}
      <path
        d="M46 88 Q42 100 46 106 L62 106 Q62 96 56 88 Z"
        fill="#34D399"
        stroke="#065F46"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M58 104 L64 106 L58 108 Z M52 105 L56 108 L50 108 Z"
        fill="#FEF3C7"
        stroke="#065F46"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Front little arm */}
      <path
        d="M68 68 Q80 68 84 74 Q82 78 76 76 Q71 74 66 74 Z"
        fill="#34D399"
        stroke="#065F46"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Optional golden scarf */}
      {hasScarf && (
        <g>
          <path
            d="M48 56 Q62 64 74 56 L72 64 Q60 70 46 63 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M48 61 L38 72 L45 75 L52 64 Z"
            fill="#FBBF24"
            stroke="#92400E"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Dragon horns */}
      <path
        d="M56 26 Q49 13 42 16 Q47 24 52 29 Z"
        fill="#F59E0B"
        stroke="#92400E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M64 25 Q60 10 51 12 Q55 21 59 27 Z"
        fill="#FDE047"
        stroke="#92400E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Open jaw & fire-breathing mouth */}
      <path
        d="M64 46 L90 50 Q88 58 76 57 Q64 56 60 50 Z"
        fill="#9F1239"
        stroke="#065F46"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M63 51 Q78 58 89 53 Q86 59 74 58 Q62 57 60 52 Z"
        fill="#34D399"
        stroke="#065F46"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Fire breath! */}
      <g className="animate-flame-flicker">
        <path
          d="M87 48 C98 44, 108 34, 120 38 C115 43, 126 42, 138 45 C126 51, 134 56, 122 59 C125 63, 114 64, 108 59 C100 61, 93 56, 87 51 Z"
          fill="#EF4444"
          stroke="#9A3412"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M88 49 C98 46, 107 40, 117 43 C114 47, 124 46, 130 48 C121 52, 125 56, 116 57 C106 58, 96 54, 88 50 Z"
          fill="#F97316"
        />
        <path
          d="M89 49.5 C97 47, 104 44, 112 46 C109 49, 116 50, 118 51 C111 54, 102 54, 89 50.5 Z"
          fill="#FDE047"
        />
        <circle cx="129" cy="34" r="2.2" fill="#FACC15" />
        <circle cx="137" cy="54" r="2" fill="#FB923C" />
        <circle cx="115" cy="65" r="1.8" fill="#FDE047" />
      </g>

      {/* Dragon head & snout */}
      <path
        d="M46 42 C46 28, 60 22, 72 28 C78 32, 82 36, 92 38 C96 40, 95 47, 89 48 C81 49, 75 47, 68 48 C62 54, 48 54, 46 42 Z"
        fill="#34D399"
        stroke="#065F46"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Ear fin */}
      <path
        d="M48 36 L39 30 L46 41 Z"
        fill="#10B981"
        stroke="#065F46"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Cute fang */}
      <path
        d="M80 47 L83 52 L86 47 Z"
        fill="#FFFFFF"
        stroke="#065F46"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Nostril, eye, brow & rosy cheek */}
      <circle cx="88" cy="41" r="1.8" fill="#065F46" />
      <circle cx="67" cy="36" r="5.5" fill="#FFFFFF" stroke="#065F46" strokeWidth="2" />
      <circle cx="68.5" cy="36" r="3" fill="#0F172A" />
      <circle cx="69.5" cy="34.8" r="1.1" fill="#FFFFFF" />
      <path d="M61 30 Q67 27 73 30" fill="none" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="62" cy="44" rx="3.5" ry="2" fill="#FDA4AF" opacity="0.7" />

      {/* Headwear accessories */}
      {hasFlower && (
        <g>
          <circle cx="52" cy="24" r="4.5" fill="#F472B6" stroke="#9D174D" strokeWidth="1.4" />
          <circle cx="63" cy="21" r="5.2" fill="#FACC15" stroke="#A16207" strokeWidth="1.4" />
          <circle cx="73" cy="25" r="4.2" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.4" />
        </g>
      )}
      {hasHat && (
        <g>
          <ellipse cx="62" cy="23" rx="18" ry="4.5" fill="#15803D" stroke="#14532D" strokeWidth="2" />
          <path d="M50 23 L62 5 L74 23 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      )}
      {hasCrown && (
        <g>
          <path
            d="M49 24 L52 10 L59 17 L63 8 L67 17 L74 10 L76 24 Z"
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="63" cy="18" r="2.2" fill="#EF4444" />
        </g>
      )}
    </svg>
  );
};
