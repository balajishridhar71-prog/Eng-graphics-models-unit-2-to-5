export interface SyllabusFormula {
  label: string;
  expression: string;
  note: string;
}

export interface SyllabusUnit {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  family: 'orthographic' | 'pictorial';
  familyLabel: string;
  filePath: string;
  summary: string;
  dimensionLabel: string;
  stepsLabel: string;
  presetsLabel: string;
  prerequisite: string;
  objectives: string[];
  formulas: SyllabusFormula[];
  checklist: string[];
  examTips: string[];
  theme: {
    primary: string;
    primaryDark: string;
    softBg: string;
    softBorder: string;
    badgeText: string;
    accentHex: string;
    secondaryHex: string;
    gradientFrom: string;
    gradientTo: string;
  };
}

export const SYLLABUS_UNITS: SyllabusUnit[] = [
  {
    id: 'straight-lines',
    number: 1,
    shortTitle: 'Lines',
    title: 'Projection of Straight Lines',
    family: 'orthographic',
    familyLabel: 'Orthographic',
    filePath: '/assets/aistudio/Projection_of_Straight_Lines__2D___3D__80a9c829.html',
    summary:
      'Master first-angle projection of lines inclined to HP, VP, or both using true lengths, locus lines, apparent angles, and traces.',
    dimensionLabel: '1D Foundations',
    stepsLabel: '6 steps',
    presetsLabel: '7 conditions',
    prerequisite: 'None — start here',
    objectives: [
      'Distinguish true length (TL) and true inclinations (θ, φ) from foreshortened views and apparent angles (α, β).',
      'Construct Front View (a′b′) and Top View (ab) using the Rotating-Line Method and horizontal loci.',
      'Locate Horizontal Trace (HT) and Vertical Trace (VT) in both 2D sheets and 3D space.',
      'Verify that the final endpoints b′ and b always lie on the same vertical end projector.'
    ],
    formulas: [
      {
        label: 'Front View length (EL)',
        expression: 'a′b′ = TL · cos(φ)',
        note: 'Foreshortened by inclination φ to VP'
      },
      {
        label: 'Top View length (PL)',
        expression: 'ab = TL · cos(θ)',
        note: 'Foreshortened by inclination θ to HP'
      },
      {
        label: 'Elevation difference',
        expression: 'Δz = TL · sin(θ)',
        note: 'Vertical height between endpoints A and B'
      },
      {
        label: 'Plan depth difference',
        expression: 'Δy = TL · sin(φ)',
        note: 'Perpendicular distance change in front of VP'
      },
      {
        label: 'Constraint condition',
        expression: 'θ + φ ≤ 90°',
        note: 'At θ + φ = 90° the line lies in a Profile Plane'
      }
    ],
    checklist: [
      'Draw the XY reference line and mark a′ (hₐ above XY) and a (dₐ below XY).',
      'Draw TL line a′b₁′ at angle θ to XY and extend horizontal Locus of b′.',
      'Draw TL line ab₂ at angle φ to XY and extend horizontal Locus of b.',
      'Project b₁′ down to horizontal through a (giving b₁) and b₂ up to b₂′.',
      'Swing arcs with centers a′ and a to intersect the loci at b′ and b.',
      'Join final dark lines a′b′ and ab and confirm b′b is strictly vertical.'
    ],
    examTips: [
      'Always keep true angles (θ, φ) strictly on the TL lines, never on the final foreshortened views.',
      'When θ + φ = 90°, both final views align vertically on one projector line with α = β = 90°.'
    ],
    theme: {
      primary: 'bg-blue-600',
      primaryDark: 'hover:bg-blue-700',
      softBg: 'bg-blue-50',
      softBorder: 'border-blue-200',
      badgeText: 'text-blue-700',
      accentHex: '#2563eb',
      secondaryHex: '#059669',
      gradientFrom: '#2563eb',
      gradientTo: '#059669'
    }
  },
  {
    id: 'solids',
    number: 2,
    shortTitle: 'Solids',
    title: 'Projection of Solids',
    family: 'orthographic',
    familyLabel: 'Orthographic',
    filePath: '/assets/aistudio/Projection_of_Solids___Complete_Application_File__1__20ab69ee.html',
    summary:
      'Build 3-stage orthographic views for prisms, pyramids, cylinders, and cones resting on HP or VP with doubly inclined axes.',
    dimensionLabel: '3D Orthographic',
    stepsLabel: '8 stages',
    presetsLabel: '4 solid families',
    prerequisite: 'Unit 1: Straight Lines',
    objectives: [
      'Stage the initial true shape on the resting plane (HP or VP) according to edge or corner resting rules.',
      'Tilt the solid accurately in Stage 2 while keeping the resting element anchored on XY.',
      'Rotate the apparent plan/elevation in Stage 3 and transfer coordinates via orthogonal projectors.',
      'Apply visibility rules to distinguish continuous visible edges, dashed hidden edges, and bracketed vertex labels.'
    ],
    formulas: [
      {
        label: 'Stage 2 tilt angle',
        expression: 'tilt = 90° − θ (or φ)',
        note: 'Measured from upright axis to first reference plane'
      },
      {
        label: 'Polygon circumradius',
        expression: 'R = a / (2 · sin(π / n))',
        note: 'For regular n-sided prism or pyramid base of side a'
      },
      {
        label: 'Cylinder/Cone generators',
        expression: 'n = 8 equal divisions',
        note: 'Standard textbook points a–h (top) and 1–8 (base)'
      }
    ],
    checklist: [
      'Draw XY line and label V.P. above and H.P. below.',
      'Construct the true base shape on the resting plane (edge or corner positioned right).',
      'Project upward/downward to complete Stage 1 elevation and axis centerline.',
      'Redraw Stage 1 elevation tilted so the axis makes θ to HP (or φ to VP).',
      'Project horizontal and vertical rays to obtain the Stage 2 foreshortened view.',
      'Rotate Stage 2 view to angle φ (or θ) and project final Stage 3 view with hidden lines.'
    ],
    examTips: [
      'The outer boundary of every orthographic view is always drawn as a continuous visible line.',
      'For resting-on-corner solids, tilt the diagonal perpendicular to XY; for resting-on-edge, keep the resting edge perpendicular to XY.'
    ],
    theme: {
      primary: 'bg-indigo-600',
      primaryDark: 'hover:bg-indigo-700',
      softBg: 'bg-indigo-50',
      softBorder: 'border-indigo-200',
      badgeText: 'text-indigo-700',
      accentHex: '#4f46e5',
      secondaryHex: '#0d9488',
      gradientFrom: '#4f46e5',
      gradientTo: '#0d9488'
    }
  },
  {
    id: 'sections',
    number: 3,
    shortTitle: 'Sections',
    title: 'Sections of Solids',
    family: 'orthographic',
    familyLabel: 'Orthographic',
    filePath: '/assets/aistudio/Projection_of_Cut_Sections_of_Solids__2D_3D_Simulation__2561de2b.html',
    summary:
      'Slice solids with inclined cutting planes (VT), project sectional views with 45° hatching, and construct the exact True Shape.',
    dimensionLabel: 'Cutting Planes',
    stepsLabel: '6 steps',
    presetsLabel: '6 solid types',
    prerequisite: 'Unit 2: Solids',
    objectives: [
      'Position an Auxiliary Inclined Plane (AIP) represented by its Vertical Trace (VT) at height zc and angle θ.',
      'Identify intersection points (1′, 2′...) along slant edges or generators and project them to the Top View.',
      'Draw the Sectional Top View with uniform 45° hatching inside the cut boundary.',
      'Project perpendicular to VT onto an auxiliary reference line X₁Y₁ to reveal the True Shape of the section.'
    ],
    formulas: [
      {
        label: 'Section plane equation',
        expression: 'z = zc + x · tan(θ)',
        note: 'Vertical trace inclined at θ to HP through axis height zc'
      },
      {
        label: 'True Shape transfer',
        expression: 'd⊥ = d(XY to TV point)',
        note: 'Copy perpendicular distance from XY directly past X₁Y₁'
      },
      {
        label: 'Equal-inclination preset',
        expression: '0° (edge ∥ VP) · 45° / 30°',
        note: 'Use 30° for hexagonal solids to expose symmetry'
      }
    ],
    checklist: [
      'Draw the complete Top View and Front View of the uncut solid.',
      'Mark cut height zc along the axis and draw VT at angle θ with thick dark ends.',
      'Label every intersection point (1′, 2′, 3′...) where VT crosses visible and hidden edges.',
      'Project section points down vertically onto corresponding edges in Top View.',
      'Join the cut loop cleanly and apply crisp 45° parallel hatching lines.',
      'Draw X₁Y₁ parallel to VT, transfer Top View depths, and hatch the True Shape.'
    ],
    examTips: [
      'Keep the removed upper portion drawn in thin continuous lines in 2D; only darken the retained solid below VT.',
      'Always hatch at 45° with equal spacing — avoid crossing dimension numbers or vertex labels.'
    ],
    theme: {
      primary: 'bg-rose-600',
      primaryDark: 'hover:bg-rose-700',
      softBg: 'bg-rose-50',
      softBorder: 'border-rose-200',
      badgeText: 'text-rose-700',
      accentHex: '#e11d48',
      secondaryHex: '#dc2626',
      gradientFrom: '#dc2626',
      gradientTo: '#e11d48'
    }
  },
  {
    id: 'isometric',
    number: 4,
    shortTitle: 'Isometric',
    title: 'Isometric View & Projection',
    family: 'pictorial',
    familyLabel: 'Pictorial',
    filePath: '/assets/aistudio/Isometric_View___Isometric_Projection_of_Solids__2D_3D_Simulation___1__e4a59a56.html',
    summary:
      'Convert orthographic views into 3D pictorial drawings using 30°-30°-90° axes, the enclosing box method, and the Four-Center Method.',
    dimensionLabel: 'Axonometric 3D',
    stepsLabel: '6 steps',
    presetsLabel: '11 solids',
    prerequisite: 'Unit 3: Sections',
    objectives: [
      'Differentiate between Isometric View (true scale 1.000) and Isometric Projection (foreshortened scale 0.8165).',
      'Transfer non-isometric slopes, truncated prism cuts, and L-block steps inside an enclosing bounding box.',
      'Construct isometric circles (ellipses) accurately using the Four-Center Method rhombus and tangent arcs.',
      'Verify exact tangent generator connections for cylinders, cones, frustums, and combined solids.'
    ],
    formulas: [
      {
        label: 'Isometric Scale ratio',
        expression: 'Lᵢₛₒ / Lₜᵣᵤₑ = √(2/3) ≈ 0.8165',
        note: 'Ratio of cos(30°) / cos(45°) for Isometric Projection'
      },
      {
        label: 'Isometric axes angles',
        expression: 'X: +30° · Y: +150° · Z: +90°',
        note: 'Equal 120° separation between principal axes'
      },
      {
        label: 'Four-Center radii',
        expression: 'R_big = (√3/2)L · R_small = (√3/6)L',
        note: 'Constructed from rhombus side L = D (scaled if Iso Proj)'
      }
    ],
    checklist: [
      'Draw the full-scale First-Angle Orthographic views with enclosing box (1-2-3-4).',
      'Draw the 30°-30°-90° isometric axes and (if Isometric Projection) the isometric scale.',
      'Construct the enclosing isometric bounding box transferred from TV and FV.',
      'Locate base vertices or construct the Four-Center Method rhombus and centers C₁–C₄.',
      'Join slant edges, exact tangent generators, and dashed hidden back lines.',
      'Darken visible outlines cleanly and annotate aligned isometric dimensions.'
    ],
    examTips: [
      'If the problem says "Isometric Projection", multiply all lengths by 0.8165; if it says "Isometric View" or "Drawing", use true 1:1 dimensions.',
      'Never draw hidden lines in a standard Isometric exam drawing unless explicitly asked — use the toggle to practice both!'
    ],
    theme: {
      primary: 'bg-amber-600',
      primaryDark: 'hover:bg-amber-700',
      softBg: 'bg-amber-50',
      softBorder: 'border-amber-200',
      badgeText: 'text-amber-800',
      accentHex: '#d97706',
      secondaryHex: '#b45309',
      gradientFrom: '#d97706',
      gradientTo: '#ea580c'
    }
  },
  {
    id: 'perspective',
    number: 5,
    shortTitle: 'Perspective',
    title: 'Perspective Projection',
    family: 'pictorial',
    familyLabel: 'Pictorial',
    filePath: '/assets/aistudio/Perspective_Projection_Studio___2D_3D_Drafting___Spatial_Lab_e46a17d1.html',
    summary:
      'Generate realistic 1-point and 2-point perspectives via Visual Ray (Top+Front / Top+Side) and Vanishing Point methods with live 3D spatial lab.',
    dimensionLabel: 'Central Projection',
    stepsLabel: '6 steps',
    presetsLabel: '11 solids · 7 presets',
    prerequisite: 'Unit 4: Isometric',
    objectives: [
      'Establish Picture Plane (PP), Horizon Line (HL), Ground Line (GL), and Station Point (s, s′, s″).',
      'Construct exact perspectives using Visual Ray (Top+Front & Top+Side) and Vanishing Point methods.',
      'Locate Left/Right Vanishing Points (VL, VR) and transfer true heights via the Line of True Heights (LOH).',
      'Explore bird’s-eye, eye-level, worm’s-eye, elevated, and straddling-PP camera configurations.'
    ],
    formulas: [
      {
        label: '1-Point Parallel VP',
        expression: 'θ = 0° → single V on HL',
        note: 'Front face parallel to Picture Plane (PP)'
      },
      {
        label: '2-Point Vanishing Points',
        expression: 'VL = xₛ − dₛₚ·tan(θ) · VR = xₛ + dₛₚ/tan(θ)',
        note: 'Measured along HL from the Station Point vertical'
      },
      {
        label: 'Apparent perspective scale',
        expression: 't = dₛₚ / (y + dₛₚ)',
        note: 'Objects behind PP shrink; parts in front enlarge'
      }
    ],
    checklist: [
      'Draw datum lines PP, HL, GL and locate the Station Point projections s, s′ (or s″).',
      'Plot the orthographic Top View relative to PP and Front/Side reference views.',
      'Cast visual rays from each vertex to s and s′/s″ (or parallel rays to VL and VR).',
      'Mark piercing points p₁ on PP and drop vertical construction projectors.',
      'Join the visible perspective envelope and apply subtle face shading.',
      'Finish dashed hidden edges and verify non-overlapping corner labels.'
    ],
    examTips: [
      'True heights can ONLY be measured on a vertical edge lying directly in the Picture Plane (PP) — otherwise project to LOH first.',
      'Keep the Station Point distance dₛₚ roughly 2× to 3× the width of the object to prevent steep visual distortion.'
    ],
    theme: {
      primary: 'bg-violet-600',
      primaryDark: 'hover:bg-violet-700',
      softBg: 'bg-violet-50',
      softBorder: 'border-violet-200',
      badgeText: 'text-violet-700',
      accentHex: '#7c3aed',
      secondaryHex: '#0891b2',
      gradientFrom: '#7c3aed',
      gradientTo: '#0891b2'
    }
  }
];

export const LINE_CONVENTIONS = [
  {
    name: 'Visible outline',
    usage: 'Continuous thick line for final front, top, and pictorial boundaries',
    style: 'solid-thick',
    color: '#0f172a'
  },
  {
    name: 'Hidden edge',
    usage: 'Short evenly spaced dashes for obstructed edges behind faces',
    style: 'dashed',
    color: '#475569'
  },
  {
    name: 'Axis / Center line',
    usage: 'Alternating long-short dash-dot chain for symmetry and rotation axes',
    style: 'chain',
    color: '#dc2626'
  },
  {
    name: 'Section trace (VT)',
    usage: 'Chain line thickened at both ends marking the cutting plane',
    style: 'vt',
    color: '#e11d48'
  },
  {
    name: 'Projectors & Loci',
    usage: 'Continuous thin lines transferring coordinates between views',
    style: 'thin',
    color: '#0284c7'
  }
] as const;

export const FIRST_ANGLE_RULES = [
  {
    label: 'Object placement',
    detail: 'First Quadrant: above H.P. and in front of V.P.'
  },
  {
    label: 'Front View (Elevation)',
    detail: 'Projected on V.P. — always drawn above the XY line'
  },
  {
    label: 'Top View (Plan)',
    detail: 'Projected on H.P. — rotated 90° clockwise below XY'
  },
  {
    label: 'Hidden vertex naming',
    detail: 'Obscured points are placed in parentheses, e.g. a(1)'
  }
];
