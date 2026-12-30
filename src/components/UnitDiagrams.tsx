interface UnitDiagramProps {
  unitId: string;
}

/**
 * Custom crisp SVG engineering illustrations tailored to each syllabus unit.
 * Uses each unit's authentic drafting color palette.
 */
export function UnitDiagram({ unitId }: UnitDiagramProps) {
  switch (unitId) {
    case 'straight-lines':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-lines" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#dbeafe" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="280" height="132" fill="#f8fbff" />
          <rect width="280" height="132" fill="url(#grid-lines)" />
          {/* XY Line */}
          <line x1="22" y1="68" x2="258" y2="68" stroke="#0f172a" strokeWidth="1.6" />
          <text x="24" y="60" fontSize="9" fontWeight="700" fill="#2563eb" fontFamily="JetBrains Mono, monospace">VP</text>
          <text x="24" y="81" fontSize="9" fontWeight="700" fill="#059669" fontFamily="JetBrains Mono, monospace">HP</text>
          {/* End Projectors */}
          <line x1="74" y1="48" x2="74" y2="88" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="176" y1="20" x2="176" y2="112" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
          {/* Loci */}
          <line x1="60" y1="20" x2="236" y2="20" stroke="#7c3aed" strokeWidth="0.9" strokeDasharray="6 3 2 3" opacity="0.65" />
          <line x1="60" y1="112" x2="236" y2="112" stroke="#db2777" strokeWidth="0.9" strokeDasharray="6 3 2 3" opacity="0.65" />
          {/* True Length Construction Lines */}
          <line x1="74" y1="48" x2="204" y2="20" stroke="#7c3aed" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.7" />
          <line x1="74" y1="88" x2="212" y2="112" stroke="#db2777" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.7" />
          {/* Rotation Arcs */}
          <path d="M 196 48 A 122 122 0 0 0 176 20" fill="none" stroke="#2563eb" strokeWidth="1" opacity="0.45" />
          <path d="M 200 88 A 126 126 0 0 1 176 112" fill="none" stroke="#059669" strokeWidth="1" opacity="0.45" />
          {/* Final Front View (Blue) */}
          <line x1="74" y1="48" x2="176" y2="20" stroke="#2563eb" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="74" cy="48" r="3.6" fill="#2563eb" stroke="#fff" strokeWidth="1.2" />
          <circle cx="176" cy="20" r="3.6" fill="#2563eb" stroke="#fff" strokeWidth="1.2" />
          <text x="64" y="46" fontSize="9.5" fontWeight="700" fill="#1d4ed8" fontFamily="JetBrains Mono, monospace">a′</text>
          <text x="181" y="16" fontSize="9.5" fontWeight="700" fill="#1d4ed8" fontFamily="JetBrains Mono, monospace">b′</text>
          {/* Final Top View (Green) */}
          <line x1="74" y1="88" x2="176" y2="112" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="74" cy="88" r="3.6" fill="#059669" stroke="#fff" strokeWidth="1.2" />
          <circle cx="176" cy="112" r="3.6" fill="#059669" stroke="#fff" strokeWidth="1.2" />
          <text x="64" y="96" fontSize="9.5" fontWeight="700" fill="#047857" fontFamily="JetBrains Mono, monospace">a</text>
          <text x="181" y="121" fontSize="9.5" fontWeight="700" fill="#047857" fontFamily="JetBrains Mono, monospace">b</text>
          {/* Angle Callout */}
          <text x="112" y="34" fontSize="8.5" fontWeight="700" fill="#2563eb" fontFamily="JetBrains Mono, monospace">α</text>
          <text x="112" y="108" fontSize="8.5" fontWeight="700" fill="#059669" fontFamily="JetBrains Mono, monospace">β</text>
        </svg>
      );

    case 'solids':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-solids" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#e0e7ff" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="280" height="132" fill="#f8f9ff" />
          <rect width="280" height="132" fill="url(#grid-solids)" />
          {/* 3-Stage Flow */}
          <line x1="16" y1="78" x2="264" y2="78" stroke="#0f172a" strokeWidth="1.5" />
          {/* Stage 1 Upright Prism */}
          <rect x="34" y="30" width="32" height="48" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.6" />
          <line x1="50" y1="24" x2="50" y2="82" stroke="#dc2626" strokeWidth="1" strokeDasharray="5 2 1.5 2" />
          <rect x="34" y="88" width="32" height="28" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
          {/* Stage 1 -> 2 Rays */}
          <line x1="66" y1="88" x2="112" y2="88" stroke="#0284c7" strokeWidth="0.85" strokeDasharray="3 3" />
          <line x1="66" y1="116" x2="148" y2="116" stroke="#0284c7" strokeWidth="0.85" strokeDasharray="3 3" />
          {/* Stage 2 Tilted Prism */}
          <polygon points="104,78 134,36 158,53 128,78" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.8" />
          <line x1="128" y1="78" x2="128" y2="108" stroke="#0284c7" strokeWidth="0.85" strokeDasharray="3 3" />
          <polygon points="104,90 134,90 158,112 128,112" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
          {/* Stage 2 -> 3 Rays */}
          <line x1="158" y1="53" x2="218" y2="53" stroke="#7c3aed" strokeWidth="0.85" strokeDasharray="3 3" />
          <line x1="134" y1="36" x2="202" y2="36" stroke="#7c3aed" strokeWidth="0.85" strokeDasharray="3 3" />
          {/* Stage 3 Rotated 3D Solid */}
          <polygon points="196,68 214,32 246,42 228,72" fill="#4f46e5" fillOpacity="0.18" stroke="#4f46e5" strokeWidth="2" />
          <line x1="214" y1="32" x2="246" y2="42" stroke="#0d9488" strokeWidth="2" />
          <line x1="196" y1="68" x2="232" y2="62" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <polygon points="194,96 226,86 248,104 216,116" fill="#0d9488" fillOpacity="0.16" stroke="#0d9488" strokeWidth="1.6" />
          {/* Labels */}
          <text x="50" y="126" textAnchor="middle" fontSize="8" fontWeight="700" fill="#475569" fontFamily="JetBrains Mono, monospace">S1</text>
          <text x="131" y="126" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4f46e5" fontFamily="JetBrains Mono, monospace">S2 (θ)</text>
          <text x="220" y="126" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0d9488" fontFamily="JetBrains Mono, monospace">S3 (φ)</text>
        </svg>
      );

    case 'sections':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-sec" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#ffe4e6" strokeWidth="0.7" />
            </pattern>
            <pattern id="hatch-red" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#e11d48" strokeWidth="1.15" />
            </pattern>
            <pattern id="hatch-blue" width="6" height="6" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#2563eb" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="280" height="132" fill="#fff8f9" />
          <rect width="280" height="132" fill="url(#grid-sec)" />
          {/* XY Line */}
          <line x1="18" y1="74" x2="210" y2="74" stroke="#0f172a" strokeWidth="1.5" />
          {/* Pyramid Front View */}
          <polygon points="88,74 146,74 117,24" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="3 2.5" />
          <polygon points="88,74 146,74 134,54 102,48" fill="#ffe4e6" fillOpacity="0.45" stroke="#0f172a" strokeWidth="2.1" />
          {/* Section Plane VT */}
          <line x1="74" y1="62" x2="164" y2="30" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="10 3 2 3" />
          <line x1="74" y1="62" x2="88" y2="57" stroke="#dc2626" strokeWidth="3.2" />
          <line x1="150" y1="35" x2="164" y2="30" stroke="#dc2626" strokeWidth="3.2" />
          <text x="168" y="32" fontSize="9.5" fontWeight="700" fill="#dc2626" fontFamily="JetBrains Mono, monospace">VT</text>
          {/* Projectors to Top View */}
          <line x1="102" y1="48" x2="102" y2="102" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="134" y1="54" x2="134" y2="108" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />
          {/* Sectional Top View */}
          <rect x="88" y="84" width="58" height="36" fill="none" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points="102,91 134,94 134,110 102,113" fill="url(#hatch-blue)" stroke="#1d4ed8" strokeWidth="1.6" />
          {/* Auxiliary Line X1Y1 & True Shape */}
          <line x1="172" y1="18" x2="216" y2="102" stroke="#0f172a" strokeWidth="1.2" opacity="0.65" />
          <polygon points="196,24 234,36 244,74 208,68" fill="url(#hatch-red)" stroke="#be123c" strokeWidth="1.8" />
          <text x="220" y="90" textAnchor="middle" fontSize="8" fontWeight="700" fill="#be123c" fontFamily="JetBrains Mono, monospace">TRUE SHAPE</text>
        </svg>
      );

    case 'isometric':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-iso" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#fef3c7" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="280" height="132" fill="#fffcf5" />
          <rect width="280" height="132" fill="url(#grid-iso)" />
          {/* Ortho Mini Side */}
          <rect x="28" y="34" width="42" height="40" fill="#fde68a" fillOpacity="0.35" stroke="#0f172a" strokeWidth="1.6" />
          <circle cx="49" cy="100" r="18" fill="#fef3c7" stroke="#0f172a" strokeWidth="1.6" />
          <line x1="20" y1="78" x2="80" y2="78" stroke="#0f172a" strokeWidth="1.2" />
          <line x1="49" y1="24" x2="49" y2="122" stroke="#dc2626" strokeWidth="0.9" strokeDasharray="5 2 1.5 2" />
          {/* 30-30 Axes */}
          <line x1="120" y1="100" x2="246" y2="100" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="4 3" />
          <line x1="184" y1="100" x2="244" y2="65" stroke="#dc2626" strokeWidth="1.2" />
          <line x1="184" y1="100" x2="124" y2="65" stroke="#059669" strokeWidth="1.2" />
          <line x1="184" y1="100" x2="184" y2="18" stroke="#2563eb" strokeWidth="1.2" />
          {/* Isometric Cylinder / Box */}
          <polygon points="184,104 226,80 226,40 184,64" fill="#d97706" fillOpacity="0.14" stroke="#b45309" strokeWidth="1.1" strokeDasharray="3 2.5" />
          <polygon points="184,104 142,80 142,40 184,64" fill="#f59e0b" fillOpacity="0.12" stroke="#b45309" strokeWidth="1.1" strokeDasharray="3 2.5" />
          {/* Bottom Ellipse (solid front, dashed back) */}
          <ellipse cx="184" cy="80" rx="36" ry="20" fill="#fde68a" fillOpacity="0.35" stroke="#0f172a" strokeWidth="1.9" />
          {/* Cylinder Sides */}
          <line x1="148" y1="42" x2="148" y2="80" stroke="#0f172a" strokeWidth="2.1" />
          <line x1="220" y1="42" x2="220" y2="80" stroke="#0f172a" strokeWidth="2.1" />
          {/* Top Ellipse (Four-Center visual) */}
          <ellipse cx="184" cy="42" rx="36" ry="20" fill="#fbbf24" fillOpacity="0.45" stroke="#0f172a" strokeWidth="2.1" />
          {/* Rhombus ticks */}
          <polygon points="184,64 228,42 184,20 140,42" fill="none" stroke="#0284c7" strokeWidth="0.9" strokeDasharray="3 2.5" />
          <text x="228" y="96" fontSize="8.5" fontWeight="700" fill="#b45309" fontFamily="JetBrains Mono, monospace">30°</text>
          <text x="122" y="96" fontSize="8.5" fontWeight="700" fill="#059669" fontFamily="JetBrains Mono, monospace">30°</text>
        </svg>
      );

    case 'perspective':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-persp" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#ede9fe" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="280" height="132" fill="#faf8ff" />
          <rect width="280" height="132" fill="url(#grid-persp)" />
          {/* Horizon Line (HL) & Ground Line (GL) */}
          <line x1="16" y1="44" x2="264" y2="44" stroke="#7c3aed" strokeWidth="1.2" strokeDasharray="7 3" />
          <line x1="16" y1="112" x2="264" y2="112" stroke="#0f172a" strokeWidth="1.5" />
          {/* Vanishing Rays */}
          <line x1="36" y1="44" x2="146" y2="28" stroke="#8b5cf6" strokeWidth="0.95" opacity="0.6" />
          <line x1="36" y1="44" x2="146" y2="108" stroke="#8b5cf6" strokeWidth="0.95" opacity="0.6" />
          <line x1="244" y1="44" x2="146" y2="28" stroke="#0891b2" strokeWidth="0.95" opacity="0.6" />
          <line x1="244" y1="44" x2="146" y2="108" stroke="#0891b2" strokeWidth="0.95" opacity="0.6" />
          <line x1="36" y1="44" x2="196" y2="78" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.4" />
          <line x1="244" y1="44" x2="100" y2="74" stroke="#0891b2" strokeWidth="0.8" opacity="0.4" />
          {/* 2-Point Perspective Solid */}
          <polygon points="100,40 146,28 146,108 100,82" fill="#7c3aed" fillOpacity="0.22" stroke="#0f172a" strokeWidth="2" />
          <polygon points="146,28 196,42 196,86 146,108" fill="#0891b2" fillOpacity="0.22" stroke="#0f172a" strokeWidth="2" />
          <polygon points="100,40 146,28 196,42 146,56" fill="#e0e7ff" fillOpacity="0.55" stroke="#0f172a" strokeWidth="1.7" />
          {/* Hidden Back Corner */}
          <line x1="146" y1="56" x2="146" y2="108" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          {/* Vanishing Points */}
          <circle cx="36" cy="44" r="4" fill="#7c3aed" stroke="#fff" strokeWidth="1.4" />
          <circle cx="244" cy="44" r="4" fill="#0891b2" stroke="#fff" strokeWidth="1.4" />
          <text x="26" y="34" fontSize="9" fontWeight="700" fill="#6d28d9" fontFamily="JetBrains Mono, monospace">VL</text>
          <text x="234" y="34" fontSize="9" fontWeight="700" fill="#0e7490" fontFamily="JetBrains Mono, monospace">VR</text>
          <text x="146" y="125" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="JetBrains Mono, monospace">GL</text>
          <text x="146" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill="#6d28d9" fontFamily="JetBrains Mono, monospace">LOH</text>
        </svg>
      );

    default:
      return null;
  }
}
