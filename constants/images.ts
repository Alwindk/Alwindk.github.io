// This file contains SVG strings for visual questions.

// --- Standardized Pictograms (more accurate) ---

export const NO_DRINKING_WATER_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="45" fill="white" stroke="red" stroke-width="8"/>
  <line x1="20" y1="80" x2="80" y2="20" stroke="red" stroke-width="8"/>
  <g fill="none" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M65 50 V 30 H 75" />
    <path d="M65 40 H 55" />
    <path d="M35 80 V 55 C 35 45, 65 45, 65 55 V 80 Z" />
    <path d="M45 70 Q 50 75 55 70" />
    <path d="M45 60 Q 50 65 55 60" />
  </g>
</svg>`;

export const HIGH_TEMP_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 5 L95 95 H5 Z" fill="#FFC107" stroke="black" stroke-width="3"/>
    <g fill="black">
        <path d="M50 70 L55 60 L60 70 L65 60 L70 70 L75 60 L80 70"/>
        <path d="M50 50 L55 40 L60 50 L65 40 L70 50 L75 40 L80 50"/>
        <path d="M50 30 L55 20 L60 30 L65 20 L70 30 L75 20 L80 30"/>
    </g>
</svg>`;

export const FALL_HAZARD_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 5 L95 95 H5 Z" fill="#FFC107" stroke="black" stroke-width="3"/>
  <g transform="translate(5, 5)">
    <path d="M30 85 H 70" stroke="black" stroke-width="5" />
    <circle cx="45" cy="25" r="5" fill="black"/>
    <path d="M42 30 L 30 50 L 40 52 L 25 70 L 40 80" stroke="black" stroke-width="5" fill="none"/>
  </g>
</svg>`;

export const OXIDIZING_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 5 L95 95 H5 Z" fill="#FFC107" stroke="black" stroke-width="3"/>
  <circle cx="50" cy="65" r="20" fill="none" stroke="black" stroke-width="5"/>
  <path d="M50,45 C 65,45 65,25 50,25 C 35,25 35,45 50,45 Z" fill="black" />
  <path d="M40 35 L 35 20" stroke="black" stroke-width="5"/>
  <path d="M60 35 L 65 20" stroke="black" stroke-width="5"/>
  <path d="M50 30 L 50 15" stroke="black" stroke-width="5"/>
</svg>`;

export const FACE_SHIELD_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="48" fill="#0077c8"/>
  <g fill="white">
    <path d="M25 60 C 25 85, 75 85, 75 60 V 40 H 25 Z" />
    <path d="M20 35 H 80 A 5 5 0 0 1 80 45 H 20 A 5 5 0 0 1 20 35 Z" />
  </g>
</svg>`;

export const EYE_PROTECTION_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="48" fill="#0077c8"/>
  <g fill="none" stroke="white" stroke-width="6" stroke-linecap="round">
    <path d="M25 65 V 50 H 75 V 65"/>
    <path d="M30 50 V 40 H 45"/>
    <path d="M70 50 V 40 H 55"/>
    <line x1="45" y1="40" x2="55" y2="40"/>
  </g>
</svg>`;

export const RESPIRATOR_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="48" fill="#0077c8"/>
  <g fill="white" stroke-linejoin="round">
    <path d="M20 75 V 50 C 20 35, 80 35, 80 50 V 75 H 65 V 60 H 35 V 75 Z" />
    <rect x="40" y="45" width="20" height="20" rx="3" fill="#BDBDBD"/>
  </g>
</svg>`;

export const NO_ENTRY_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="45" fill="white" stroke="red" stroke-width="8"/>
  <line x1="20" y1="80" x2="80" y2="20" stroke="red" stroke-width="8"/>
  <rect x="35" y="35" width="30" height="45" fill="black" />
</svg>`;

export const HEARING_PROTECTION_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="48" fill="#0077c8"/>
  <g fill="white">
    <path d="M25 40 A 15 15 0 0 1 25 70 V 80 H 15 V 50 H 25 Z" />
    <path d="M75 40 A 15 15 0 0 0 75 70 V 80 H 85 V 50 H 75 Z" />
  </g>
  <path d="M25 40 C 25 20, 75 20, 75 40" fill="none" stroke="white" stroke-width="6"/>
</svg>`;

export const ELECTRICAL_HAZARD_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 5 L95 95 H5 Z" fill="#FFC107" stroke="black" stroke-width="3"/>
  <path d="M50 20 L40 55 H 60 L 50 90" stroke="black" stroke-width="6" fill="none" stroke-linejoin="round"/>
</svg>`;

export const FIRE_LADDER_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect x="5" y="5" width="90" height="90" fill="#D32F2F"/>
  <g stroke="white" stroke-width="8" stroke-linecap="round">
    <line x1="35" y1="15" x2="35" y2="85" />
    <line x1="65" y1="15" x2="65" y2="85" />
    <line x1="35" y1="30" x2="65" y2="30" />
    <line x1="35" y1="50" x2="65" y2="50" />
    <line x1="35" y1="70" x2="65" y2="70" />
  </g>
</svg>`;

export const NO_UNAUTHORIZED_ACCESS_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="45" fill="white" stroke="red" stroke-width="8"/>
  <line x1="20" y1="80" x2="80" y2="20" stroke="red" stroke-width="8"/>
  <g fill="black">
    <circle cx="50" cy="35" r="10" />
    <path d="M35,80 v-25 a15,15 0 0 1 30,0 v25 z" />
  </g>
</svg>`;

// FIX: Add missing SVG exports for HANGING_LOAD_SVG and BIOLOGICAL_HAZARD_SVG
export const HANGING_LOAD_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 5 L95 95 H5 Z" fill="#FFC107" stroke="black" stroke-width="3"/>
  <g transform="translate(0, -5)" stroke="black" stroke-width="5" fill="black" stroke-linecap="round">
    <path d="M50 25 L 50 65" stroke-linejoin="round"/>
    <path d="M50 65 A 10 10 0 1 0 30 65" fill="none"/>
    <path d="M50 65 L 50 80"/>
    <rect x="35" y="80" width="30" height="15"/>
  </g>
</svg>`;

export const BIOLOGICAL_HAZARD_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 5 L95 95 H5 Z" fill="#FFC107" stroke="black" stroke-width="3"/>
  <g transform="translate(10, 10) scale(0.8)" fill="black">
    <circle cx="50" cy="50" r="7"/>
    <path d="M50 15 A 35 35 0 0 0 15 50 A 5 5 0 0 1 23.6 55.4 A 25 25 0 0 1 50 25 A 25 25 0 0 1 76.4 55.4 A 5 5 0 0 1 85 50 A 35 35 0 0 0 50 15 Z"/>
    <path transform="rotate(120, 50, 50)" d="M50 15 A 35 35 0 0 0 15 50 A 5 5 0 0 1 23.6 55.4 A 25 25 0 0 1 50 25 A 25 25 0 0 1 76.4 55.4 A 5 5 0 0 1 85 50 A 35 35 0 0 0 50 15 Z"/>
    <path transform="rotate(240, 50, 50)" d="M50 15 A 35 35 0 0 0 15 50 A 5 5 0 0 1 23.6 55.4 A 25 25 0 0 1 50 25 A 25 25 0 0 1 76.4 55.4 A 5 5 0 0 1 85 50 A 35 35 0 0 0 50 15 Z"/>
  </g>
</svg>`;


// --- Gas Cylinders (with more realistic shading) ---
const CYLINDER_BASE = `
<svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cylinderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#b0b0b0" />
      <stop offset="20%" style="stop-color:#e0e0e0" />
      <stop offset="60%" style="stop-color:#d0d0d0" />
      <stop offset="100%" style="stop-color:#a0a0a0" />
    </linearGradient>
  </defs>
  <rect x="30" y="35" width="40" height="110" rx="5" ry="5" fill="url(#cylinderGrad)" />
  <path d="M30 40 C 30 15, 70 15, 70 40 Z" fill="{SHOULDER_COLOR}" />
  <rect x="42" y="5" width="16" height="15" fill="#606060" />
  <rect x="38" y="15" width="24" height="5" fill="#808080" />
</svg>
`;

export const OXYGEN_CYLINDER_SVG = CYLINDER_BASE.replace('{SHOULDER_COLOR}', '#FFFFFF'); // White
export const NITROGEN_CYLINDER_SVG = CYLINDER_BASE.replace('{SHOULDER_COLOR}', '#000000'); // Black
export const ACETYLENE_CYLINDER_SVG = CYLINDER_BASE.replace('{SHOULDER_COLOR}', '#8B4513'); // Chestnut/Maroon
export const ARGON_CYLINDER_SVG = CYLINDER_BASE.replace('{SHOULDER_COLOR}', '#005522'); // Dark Green
export const CO2_CYLINDER_SVG = CYLINDER_BASE.replace('{SHOULDER_COLOR}', '#808080'); // Gray

// --- NFPA Diamond ---
export const NFPA_DIAMOND_SVG = `
<svg viewBox="-10 -10 120 120" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(45 50 50)">
    <rect x="5" y="5" width="90" height="90" fill="none" stroke="black" stroke-width="2"/>
    <path d="M50 5 L 95 50 L 50 95" fill="#FFEB3B" stroke="black" stroke-width="1"/>
    <path d="M5 50 L 50 95 L 50 5" fill="#2196F3" stroke="black" stroke-width="1"/>
    <path d="M5 50 L 50 5 L 95 50" fill="#F44336" stroke="black" stroke-width="1"/>
    <rect x="5" y="5" width="45" height="45" fill="#2196F3" /> 
    <rect x="50" y="5" width="45" height="45" fill="#F44336" />
    <rect x="5" y="50" width="45" height="45" fill="white" />
    <rect x="50" y="50" width="45" height="45" fill="#FFEB3B" />
    <text x="28" y="55" font-family="sans-serif" font-weight="bold" font-size="20" fill="white" transform="rotate(-45 30 50)">3</text>
    <text x="50" y="32" font-family="sans-serif" font-weight="bold" font-size="20" fill="white" transform="rotate(-45 50 28)">4</text>
    <text x="72" y="55" font-family="sans-serif" font-weight="bold" font-size="20" fill="black" transform="rotate(-45 70 50)">0</text>
  </g>
</svg>
`;