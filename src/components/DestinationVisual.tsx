import React, { useState } from 'react';
import { ScenicMotif } from '../types/travel';
import { MOTIF_PHOTO_MAP } from '../assets/travelImages';

interface DestinationVisualProps {
  imageUrl?: string;
  motif: ScenicMotif;
  title: string;
  seedKey?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

function hashSeed(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) % 10000;
  }
  return h;
}

const PALETTES: Record<
  ScenicMotif,
  Array<{ skyTop: string; skyBot: string; mid: string; fg: string; sun: string }>
> = {
  alpine: [
    { skyTop: '#172A40', skyBot: '#7CB3D8', mid: '#2B4C6F', fg: '#101C2C', sun: '#F5E6C8' },
    { skyTop: '#1B365D', skyBot: '#94C5E8', mid: '#365B84', fg: '#122236', sun: '#FCEFD4' },
  ],
  mediterranean: [
    { skyTop: '#1E4D78', skyBot: '#8AC4E8', mid: '#266FA8', fg: '#102840', sun: '#FFE2A8' },
    { skyTop: '#244A6E', skyBot: '#E8B87D', mid: '#2E6B9E', fg: '#13283D', sun: '#FFF1D0' },
  ],
  desert_pyramids: [
    { skyTop: '#2A2338', skyBot: '#DF9B57', mid: '#A86E3D', fg: '#5E381E', sun: '#FFE7B3' },
    { skyTop: '#1D293E', skyBot: '#D9A76A', mid: '#B9834C', fg: '#6B4223', sun: '#FFF2CC' },
  ],
  tropical_lagoon: [
    { skyTop: '#1A5F7A', skyBot: '#7FE0DF', mid: '#2B9EB3', fg: '#0E3B4C', sun: '#FFF3C4' },
    { skyTop: '#144D6B', skyBot: '#9AE6DC', mid: '#1E829C', fg: '#0B2F3E', sun: '#FFEAAC' },
  ],
  east_asia_pagoda: [
    { skyTop: '#1B2440', skyBot: '#E59A8B', mid: '#3A3E63', fg: '#131829', sun: '#FBE5C8' },
    { skyTop: '#222F4D', skyBot: '#D6A49B', mid: '#484D70', fg: '#151B2E', sun: '#F9D8B8' },
  ],
  futuristic_skyline: [
    { skyTop: '#0E1929', skyBot: '#3286C8', mid: '#172A40', fg: '#0A1320', sun: '#C6A66B' },
    { skyTop: '#101C2C', skyBot: '#46749E', mid: '#1C324D', fg: '#0B1522', sun: '#E6C98C' },
  ],
  islamic_domes: [
    { skyTop: '#172A40', skyBot: '#C6A66B', mid: '#254363', fg: '#101C2C', sun: '#FCE6B6' },
    { skyTop: '#1B3654', skyBot: '#D8B47C', mid: '#2D5278', fg: '#112033', sun: '#FFF0CE' },
  ],
  european_classic: [
    { skyTop: '#1F344D', skyBot: '#D9B18A', mid: '#3D526B', fg: '#162333', sun: '#FAE3C0' },
    { skyTop: '#273B54', skyBot: '#99B8D4', mid: '#425973', fg: '#14202E', sun: '#F5E8D3' },
  ],
  nordic_fjord: [
    { skyTop: '#0C1726', skyBot: '#3E8E85', mid: '#18374A', fg: '#0B1622', sun: '#B4F2DF' },
    { skyTop: '#111F33', skyBot: '#4D7EA8', mid: '#1E3C58', fg: '#0D1928', sun: '#DCECF7' },
  ],
  savanna: [
    { skyTop: '#2D2229', skyBot: '#E08F4E', mid: '#8C4E2B', fg: '#3A1F14', sun: '#FFE099' },
    { skyTop: '#232838', skyBot: '#D69E56', mid: '#7E5432', fg: '#332116', sun: '#FBE4AC' },
  ],
  andes_peaks: [
    { skyTop: '#1A2D42', skyBot: '#C9A87E', mid: '#3B566E', fg: '#142230', sun: '#FAE4C2' },
    { skyTop: '#1F3A52', skyBot: '#86B3D1', mid: '#355B75', fg: '#132433', sun: '#F7EBD5' },
  ],
  caribbean_cove: [
    { skyTop: '#17617A', skyBot: '#8EE6D8', mid: '#289BA8', fg: '#103B4A', sun: '#FFF1BD' },
    { skyTop: '#1D5273', skyBot: '#F2C088', mid: '#247F9C', fg: '#113347', sun: '#FFE7B5' },
  ],
  metropolis: [
    { skyTop: '#101C2C', skyBot: '#5A84AE', mid: '#1D324A', fg: '#0B1522', sun: '#E5C687' },
    { skyTop: '#172A40', skyBot: '#B8956A', mid: '#263B54', fg: '#0E1926', sun: '#F7DFB2' },
  ],
};

const CROP_POSITIONS = ['object-center', 'object-top', 'object-bottom', 'object-left', 'object-right'];

export const DestinationVisual: React.FC<DestinationVisualProps> = ({
  imageUrl,
  motif,
  title,
  seedKey = title,
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hash = hashSeed(seedKey);
  const resolvedUrl = imageUrl || MOTIF_PHOTO_MAP[motif];
  const cropPos = imageUrl ? 'object-center' : CROP_POSITIONS[hash % CROP_POSITIONS.length];

  if (resolvedUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#172A40] ${className}`}>
        <img
          src={resolvedUrl}
          alt={title}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${cropPos} transition-transform duration-500 ease-out group-hover:scale-105 ${imgClassName}`}
        />
      </div>
    );
  }

  const options = PALETTES[motif] || PALETTES.mediterranean;
  const pal = options[hash % options.length];
  const sunX = 110 + (hash % 180);
  const sunY = 58 + (hash % 36);
  const gradId = `sky-${motif}-${hash}`;

  return (
    <div
      className={`relative overflow-hidden bg-[#172A40] ${className}`}
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 280"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${imgClassName}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pal.skyTop} />
            <stop offset="100%" stopColor={pal.skyBot} />
          </linearGradient>
        </defs>

        <rect width="400" height="280" fill={`url(#${gradId})`} />

        {/* Atmospheric glow & sun/moon */}
        <circle cx={sunX} cy={sunY} r="42" fill={pal.sun} opacity="0.16" />
        <circle cx={sunX} cy={sunY} r="22" fill={pal.sun} opacity="0.88" />

        {/* Motif-specific architectural & terrain silhouettes */}
        {motif === 'alpine' && (
          <>
            <path d="M0 220 L85 110 L155 185 L235 88 L320 175 L400 120 L400 280 L0 280 Z" fill={pal.mid} />
            <path d="M235 88 L210 122 L232 116 L248 126 L262 118 Z" fill="#F8F9FA" opacity="0.85" />
            <path d="M85 110 L68 136 L86 130 L102 138 Z" fill="#F8F9FA" opacity="0.75" />
            <path d="M0 232 Q120 205 220 230 T400 215 L400 280 L0 280 Z" fill={pal.fg} />
            <rect x="0" y="252" width="400" height="28" fill="#101C2C" opacity="0.4" />
          </>
        )}

        {(motif === 'mediterranean' || motif === 'caribbean_cove') && (
          <>
            <path d="M0 190 Q110 140 210 186 T400 170 L400 280 L0 280 Z" fill={pal.mid} opacity="0.8" />
            <rect x="0" y="205" width="400" height="75" fill={pal.fg} opacity="0.65" />
            <path d="M28 212 Q120 204 220 214 T380 210" stroke="#F8F9FA" strokeWidth="1.5" opacity="0.3" fill="none" />
            <path d="M270 198 L286 168 L294 198 Z" fill="#F8F9FA" opacity="0.88" />
            <path d="M0 228 Q75 186 135 235 L135 280 L0 280 Z" fill={pal.fg} />
          </>
        )}

        {motif === 'tropical_lagoon' && (
          <>
            <rect x="0" y="185" width="400" height="95" fill={pal.mid} opacity="0.75" />
            <path d="M0 215 Q160 195 400 222 L400 280 L0 280 Z" fill={pal.fg} opacity="0.7" />
            {/* Overwater bungalow silhouette */}
            <path d="M160 194 L195 170 L230 194 Z" fill={pal.fg} />
            <rect x="170" y="194" width="50" height="16" fill={pal.fg} />
            <line x1="176" y1="210" x2="176" y2="226" stroke={pal.fg} strokeWidth="3" />
            <line x1="214" y1="210" x2="214" y2="226" stroke={pal.fg} strokeWidth="3" />
            {/* Palm frond */}
            <path d="M45 265 Q52 195 82 162" stroke={pal.fg} strokeWidth="5" fill="none" />
            <path d="M82 162 Q105 152 122 172 M82 162 Q62 145 40 164 M82 162 Q95 182 110 198" stroke={pal.fg} strokeWidth="3" fill="none" />
          </>
        )}

        {motif === 'desert_pyramids' && (
          <>
            <path d="M55 218 L145 112 L235 218 Z" fill={pal.mid} />
            <path d="M145 112 L176 218 L235 218 Z" fill={pal.fg} opacity="0.55" />
            <path d="M185 218 L268 134 L345 218 Z" fill={pal.mid} opacity="0.9" />
            <path d="M0 222 Q120 202 260 226 T400 214 L400 280 L0 280 Z" fill={pal.fg} />
          </>
        )}

        {motif === 'east_asia_pagoda' && (
          <>
            <path d="M0 215 Q190 120 400 215 L400 280 L0 280 Z" fill={pal.mid} opacity="0.65" />
            {/* Pagoda */}
            <path d="M150 210 L250 210 L238 195 L162 195 Z" fill={pal.fg} />
            <path d="M158 182 L242 182 L232 168 L168 168 Z" fill={pal.fg} />
            <path d="M168 156 L232 156 L222 142 L178 142 Z" fill={pal.fg} />
            <rect x="182" y="156" width="36" height="72" fill={pal.fg} />
            <line x1="200" y1="116" x2="200" y2="144" stroke={pal.fg} strokeWidth="3" />
            <rect x="0" y="226" width="400" height="54" fill={pal.fg} />
          </>
        )}

        {(motif === 'futuristic_skyline' || motif === 'metropolis') && (
          <>
            <rect x="42" y="138" width="36" height="100" fill={pal.mid} />
            <rect x="90" y="112" width="44" height="126" fill={pal.mid} />
            <path d="M186 238 L194 76 L206 76 L214 238 Z" fill={pal.fg} />
            <line x1="200" y1="48" x2="200" y2="76" stroke={pal.sun} strokeWidth="2.5" />
            <rect x="234" y="124" width="40" height="114" fill={pal.mid} />
            <rect x="288" y="152" width="52" height="86" fill={pal.mid} />
            <rect x="0" y="224" width="400" height="56" fill={pal.fg} />
            <line x1="30" y1="242" x2="370" y2="242" stroke={pal.sun} strokeWidth="1" opacity="0.35" />
          </>
        )}

        {motif === 'islamic_domes' && (
          <>
            {/* Registan / Mosque Dome & Minaret silhouette */}
            <rect x="78" y="110" width="14" height="125" fill={pal.mid} />
            <rect x="308" y="110" width="14" height="125" fill={pal.mid} />
            <path d="M140 165 Q200 105 260 165 Z" fill={pal.mid} />
            <rect x="125" y="165" width="150" height="70" fill={pal.fg} />
            <path d="M174 235 L174 188 Q200 166 226 188 L226 235 Z" fill={pal.skyBot} opacity="0.35" />
            <rect x="0" y="232" width="400" height="48" fill={pal.fg} />
          </>
        )}

        {motif === 'european_classic' && (
          <>
            {/* Classic Arch / Cathedral / Eiffel inspired horizon */}
            <path d="M150 232 L182 140 L194 72 L206 72 L218 140 L250 232 Z" fill={pal.fg} />
            <path d="M178 232 Q200 198 222 232 Z" fill={pal.skyBot} opacity="0.4" />
            <rect x="30" y="176" width="90" height="60" fill={pal.mid} />
            <rect x="280" y="170" width="95" height="66" fill={pal.mid} />
            <rect x="0" y="228" width="400" height="52" fill={pal.fg} />
          </>
        )}

        {motif === 'nordic_fjord' && (
          <>
            <path d="M0 70 Q130 45 250 85 T400 58" stroke="#8CF2D4" strokeWidth="14" opacity="0.18" fill="none" />
            <path d="M0 195 L95 112 L175 205 L245 130 L340 195 L400 142 L400 280 L0 280 Z" fill={pal.mid} />
            <rect x="0" y="206" width="400" height="74" fill={pal.fg} opacity="0.85" />
          </>
        )}

        {motif === 'savanna' && (
          <>
            <path d="M0 212 Q200 196 400 216 L400 280 L0 280 Z" fill={pal.mid} />
            {/* Acacia tree */}
            <line x1="275" y1="226" x2="275" y2="162" stroke={pal.fg} strokeWidth="5" />
            <ellipse cx="275" cy="156" rx="54" ry="12" fill={pal.fg} />
            <rect x="0" y="226" width="400" height="54" fill={pal.fg} />
          </>
        )}

        {motif === 'andes_peaks' && (
          <>
            <path d="M0 218 L75 132 L135 178 L215 95 L295 176 L355 128 L400 185 L400 280 L0 280 Z" fill={pal.mid} />
            <path d="M0 230 L140 198 L270 228 L400 206 L400 280 L0 280 Z" fill={pal.fg} />
          </>
        )}
      </svg>
    </div>
  );
};
