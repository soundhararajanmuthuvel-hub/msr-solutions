import type { ProjectItem } from '../data/portfolio';

interface ProjectSchematicProps {
  type: ProjectItem['schematicType'];
}

const MOBILE_META: Record<
  ProjectItem['schematicType'],
  { title: string; steps: string[] }
> = {
  finflow: {
    title: 'Ledger & Workflow',
    steps: ['Entries', 'Reconcile', 'Statements'],
  },
  aocore: {
    title: 'Unified Operations',
    steps: ['Sales & Purchasing', 'AO Core Sync', 'Inventory & Prod'],
  },
  infiniknit: {
    title: 'Wholesale Matrix',
    steps: ['Sample', 'Bulk Tier', 'Approval'],
  },
  vian: {
    title: 'Architectural ERP',
    steps: ['Phases', 'Drawings', 'Resources'],
  },
};

export function ProjectSchematic({ type }: ProjectSchematicProps) {
  const mobile = MOBILE_META[type];

  return (
    <>
      {/* Simplified high-legibility mobile schematic */}
      <svg
        viewBox="0 0 360 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full sm:hidden"
        aria-hidden="true"
      >
        <rect width="360" height="190" fill="#17181B" />
        <line x1="0" y1="46" x2="360" y2="46" stroke="#C7A96B" strokeOpacity="0.16" />
        <text
          x="20"
          y="29"
          fill="#E6D5A7"
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
          letterSpacing="1"
        >
          {mobile.title}
        </text>
        <circle cx="334" cy="24" r="4" fill="#C7A96B" />

        {mobile.steps.map((label, idx) => {
          const y = 66 + idx * 38;
          const isMiddle = idx === 1;
          return (
            <g key={label}>
              <rect
                x="20"
                y={y}
                width="320"
                height="28"
                fill={isMiddle ? '#292A2D' : '#202226'}
                stroke={isMiddle ? '#E6D5A7' : '#C7A96B'}
                strokeOpacity={isMiddle ? 0.6 : 0.3}
              />
              <text
                x="34"
                y={y + 19}
                fill={isMiddle ? '#E6D5A7' : '#F4F2ED'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="12.5"
              >
                {`0${idx + 1} · ${label}`}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Detailed desktop/tablet schematic */}
      <div className="hidden sm:block w-full h-full">
        {type === 'finflow' && (
          <svg
            viewBox="0 0 480 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            <rect width="480" height="260" fill="#17181B" />
            <line x1="0" y1="52" x2="480" y2="52" stroke="#C7A96B" strokeOpacity="0.1" />
            <line x1="160" y1="0" x2="160" y2="260" stroke="#C7A96B" strokeOpacity="0.08" />
            <line x1="320" y1="0" x2="320" y2="260" stroke="#C7A96B" strokeOpacity="0.08" />

            <text x="24" y="32" fill="#A7A7A5" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="1.5">
              LEDGER // WORKFLOW ENGINE
            </text>
            <circle cx="448" cy="28" r="3.5" fill="#C7A96B" />

            <rect x="28" y="84" width="112" height="128" fill="#202226" stroke="#C7A96B" strokeOpacity="0.28" />
            <text x="40" y="106" fill="#E6D5A7" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              ENTRIES
            </text>
            <line x1="40" y1="120" x2="124" y2="120" stroke="#C7A96B" strokeOpacity="0.2" />
            <rect x="40" y="134" width="84" height="10" fill="#292A2D" />
            <rect x="40" y="152" width="66" height="10" fill="#292A2D" />
            <rect x="40" y="170" width="76" height="10" fill="#292A2D" />
            <rect x="40" y="188" width="54" height="10" fill="#C7A96B" fillOpacity="0.28" />

            <rect x="184" y="96" width="112" height="104" fill="#202226" stroke="#E6D5A7" strokeOpacity="0.55" />
            <text x="196" y="118" fill="#F4F2ED" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              RECONCILE
            </text>
            <circle cx="240" cy="154" r="22" stroke="#C7A96B" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="240" cy="154" r="10" fill="#C7A96B" fillOpacity="0.2" stroke="#E6D5A7" strokeWidth="1" />

            <rect x="340" y="84" width="112" height="128" fill="#202226" stroke="#C7A96B" strokeOpacity="0.28" />
            <text x="352" y="106" fill="#E6D5A7" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              STATEMENTS
            </text>
            <line x1="352" y1="120" x2="436" y2="120" stroke="#C7A96B" strokeOpacity="0.2" />
            <path d="M354 188 L376 168 L396 174 L424 142 L438 148" stroke="#E6D5A7" strokeWidth="1.4" />
            <circle cx="424" cy="142" r="3" fill="#E6D5A7" />

            <line x1="140" y1="148" x2="184" y2="148" stroke="#C7A96B" strokeOpacity="0.65" strokeWidth="1.2" />
            <line x1="296" y1="148" x2="340" y2="148" stroke="#C7A96B" strokeOpacity="0.65" strokeWidth="1.2" />
          </svg>
        )}

        {type === 'aocore' && (
          <svg
            viewBox="0 0 480 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            <rect width="480" height="260" fill="#17181B" />
            <line x1="0" y1="52" x2="480" y2="52" stroke="#C7A96B" strokeOpacity="0.1" />
            <text x="24" y="32" fill="#A7A7A5" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="1.5">
              OPERATIONS // UNIFIED CORE
            </text>
            <circle cx="448" cy="28" r="3.5" fill="#C7A96B" />

            <line x1="240" y1="154" x2="108" y2="102" stroke="#C7A96B" strokeOpacity="0.45" />
            <line x1="240" y1="154" x2="372" y2="102" stroke="#C7A96B" strokeOpacity="0.45" />
            <line x1="240" y1="154" x2="108" y2="208" stroke="#C7A96B" strokeOpacity="0.45" />
            <line x1="240" y1="154" x2="372" y2="208" stroke="#C7A96B" strokeOpacity="0.45" />

            {[
              { x: 42, y: 78, label: 'SALES' },
              { x: 326, y: 78, label: 'INVENTORY' },
              { x: 42, y: 186, label: 'PURCHASING' },
              { x: 326, y: 186, label: 'PRODUCTION' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x} y={node.y} width="112" height="44" fill="#202226" stroke="#C7A96B" strokeOpacity="0.3" />
                <text
                  x={node.x + 14}
                  y={node.y + 26}
                  fill="#F4F2ED"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                  letterSpacing="1.2"
                >
                  {node.label}
                </text>
              </g>
            ))}

            <rect x="192" y="122" width="96" height="64" fill="#292A2D" stroke="#E6D5A7" strokeOpacity="0.7" />
            <text x="208" y="151" fill="#E6D5A7" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="1.4">
              AO CORE
            </text>
            <text x="210" y="168" fill="#A7A7A5" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1">
              SYNC BUS
            </text>
          </svg>
        )}

        {type === 'infiniknit' && (
          <svg
            viewBox="0 0 480 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            <rect width="480" height="260" fill="#17181B" />
            <line x1="0" y1="52" x2="480" y2="52" stroke="#C7A96B" strokeOpacity="0.1" />
            <text x="24" y="32" fill="#A7A7A5" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="1.5">
              B2B // WHOLESALE MATRIX
            </text>
            <circle cx="448" cy="28" r="3.5" fill="#C7A96B" />

            <rect x="28" y="76" width="128" height="154" fill="#202226" stroke="#C7A96B" strokeOpacity="0.25" />
            <text x="42" y="100" fill="#E6D5A7" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              01 / SAMPLE
            </text>
            <rect x="42" y="118" width="100" height="54" fill="#292A2D" stroke="#C7A96B" strokeOpacity="0.18" />
            <line x1="54" y1="145" x2="130" y2="145" stroke="#C7A96B" strokeOpacity="0.35" />
            <rect x="42" y="186" width="76" height="8" fill="#292A2D" />
            <rect x="42" y="202" width="54" height="8" fill="#292A2D" />

            <rect x="176" y="76" width="128" height="154" fill="#202226" stroke="#C7A96B" strokeOpacity="0.25" />
            <text x="190" y="100" fill="#E6D5A7" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              02 / BULK TIER
            </text>
            <rect x="190" y="120" width="100" height="20" fill="#292A2D" />
            <rect x="190" y="148" width="100" height="20" fill="#C7A96B" fillOpacity="0.2" stroke="#C7A96B" strokeOpacity="0.45" />
            <rect x="190" y="176" width="100" height="20" fill="#292A2D" />

            <rect x="324" y="76" width="128" height="154" fill="#202226" stroke="#E6D5A7" strokeOpacity="0.5" />
            <text x="338" y="100" fill="#F4F2ED" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              03 / APPROVAL
            </text>
            <circle cx="388" cy="154" r="24" stroke="#E6D5A7" strokeWidth="1.2" />
            <path d="M377 154 L385 162 L400 146" stroke="#E6D5A7" strokeWidth="1.6" />
            <text x="344" y="206" fill="#A7A7A5" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1">
              BUYER SIGN-OFF
            </text>
          </svg>
        )}

        {type === 'vian' && (
          <svg
            viewBox="0 0 480 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            <rect width="480" height="260" fill="#17181B" />
            <line x1="0" y1="52" x2="480" y2="52" stroke="#C7A96B" strokeOpacity="0.1" />
            <text x="24" y="32" fill="#A7A7A5" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="1.5">
              STUDIO // ARCHITECTURAL ERP
            </text>
            <circle cx="448" cy="28" r="3.5" fill="#C7A96B" />

            <rect x="28" y="76" width="212" height="154" fill="#202226" stroke="#C7A96B" strokeOpacity="0.3" />
            <line x1="28" y1="112" x2="240" y2="112" stroke="#C7A96B" strokeOpacity="0.18" />
            <line x1="112" y1="112" x2="112" y2="230" stroke="#C7A96B" strokeOpacity="0.18" />
            <rect x="44" y="128" width="52" height="84" stroke="#E6D5A7" strokeOpacity="0.45" />
            <rect x="128" y="128" width="96" height="44" fill="#292A2D" />
            <rect x="128" y="182" width="96" height="30" fill="#C7A96B" fillOpacity="0.16" />
            <text x="44" y="98" fill="#E6D5A7" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              PROJECT PHASES
            </text>

            <rect x="260" y="76" width="192" height="68" fill="#202226" stroke="#C7A96B" strokeOpacity="0.25" />
            <text x="276" y="102" fill="#F4F2ED" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              DRAWING CONTROL
            </text>
            <rect x="276" y="114" width="144" height="8" fill="#292A2D" />

            <rect x="260" y="162" width="192" height="68" fill="#202226" stroke="#C7A96B" strokeOpacity="0.25" />
            <text x="276" y="188" fill="#F4F2ED" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
              RESOURCE LEDGER
            </text>
            <rect x="276" y="200" width="112" height="8" fill="#C7A96B" fillOpacity="0.32" />
          </svg>
        )}
      </div>
    </>
  );
}
