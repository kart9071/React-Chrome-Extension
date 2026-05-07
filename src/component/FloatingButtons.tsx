
const FloatingButtons = () => {
  return (
    <div id="floatingButtons" className="floating-buttons">
      {/* Chart Button */}
      <button
        className="floating-icon-btn chart-btn"
        id="chartBtn"
        data-tooltip="Chart Details"
        aria-label="Chart Details"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="medicalGradient"
              x1="0"
              y1="0"
              x2="24"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#000000ff" />
              <stop offset="100%" stopColor="#070707ff" />
            </linearGradient>
          </defs>

          <rect
            width="18"
            height="18"
            x="3"
            y="3"
            rx="3"
            stroke="url(#medicalGradient)"
            strokeWidth="2.5"
            fill="rgba(0, 184, 217, 0.08)"
          />

          <path
            d="M9 8h7"
            stroke="url(#medicalGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M8 12h6"
            stroke="url(#medicalGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M11 16h5"
            stroke="url(#medicalGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <rect
            width="18"
            height="18"
            x="3"
            y="3"
            rx="3"
            stroke="white"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
        </svg>
      </button>

      {/* Audit Button */}
      <button
        className="floating-icon-btn condition-audit-btn"
        id="conditionAuditBtn"
        data-tooltip="Audit Findings"
        aria-label="Audit Details"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
        >
          <defs>
            <linearGradient
              id="clipGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00B8D9" />
              <stop offset="100%" stopColor="#0094FF" />
            </linearGradient>
          </defs>

          <rect
            x="5"
            y="4"
            width="14"
            height="17"
            rx="2.5"
            fill="white"
            stroke="#CBD5E1"
            strokeWidth="1.8"
          />

          <line
            x1="7"
            y1="9"
            x2="17"
            y2="9"
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <line
            x1="7"
            y1="12"
            x2="17"
            y2="12"
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <line
            x1="7"
            y1="15"
            x2="17"
            y2="15"
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <rect
            x="8"
            y="2"
            width="8"
            height="4"
            rx="1"
            fill="url(#clipGradient)"
            stroke="#007BFF"
            strokeWidth="1.5"
          />

          <path
            d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
            fill="black"
            stroke="#222"
            strokeWidth="1.3"
          />

          <circle cx="18.6" cy="11.1" r="0.7" fill="white" opacity="0.8" />

          <rect
            x="5"
            y="4"
            width="14"
            height="17"
            rx="2.5"
            stroke="black"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </svg>
      </button>

      {/* MR Analysis Button */}
      <button
        className="floating-icon-btn mr-analysis-btn"
        id="mrAnalysisBtn"
        data-tooltip="MR Details"
        aria-label="Medical Record Analysis"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
        >
          <defs>
            <linearGradient
              id="analysisGradient"
              x1="0"
              y1="0"
              x2="24"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          <rect
            x="4"
            y="2"
            width="16"
            height="20"
            rx="2"
            fill="white"
            stroke="url(#analysisGradient)"
            strokeWidth="2"
          />

          <rect
            x="4"
            y="2"
            width="16"
            height="6"
            rx="2"
            fill="url(#analysisGradient)"
            opacity="0.1"
          />

          <path
            d="M7 12l3 3 4-4 3 2"
            stroke="url(#analysisGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          <circle cx="7" cy="12" r="1.5" fill="url(#analysisGradient)" />
          <circle cx="10" cy="15" r="1.5" fill="url(#analysisGradient)" />
          <circle cx="14" cy="11" r="1.5" fill="url(#analysisGradient)" />
          <circle cx="17" cy="13" r="1.5" fill="url(#analysisGradient)" />

          <line
            x1="6"
            y1="17"
            x2="12"
            y2="17"
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <line
            x1="6"
            y1="19"
            x2="18"
            y2="19"
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default FloatingButtons;