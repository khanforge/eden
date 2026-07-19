"use client";

import { useEffect, useState } from "react";

export function OrgTreeVisual() {
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setDrawn(true), 150);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <svg
      viewBox="0 0 480 400"
      className="w-full max-w-md"
      role="img"
      aria-label="Diagram showing a company splitting into a Super Admin, who manages employees each assigned a permission group"
    >
      <style>{`
        .branch {
          stroke-dasharray: 300;
          stroke-dashoffset: 300;
          transition: stroke-dashoffset 900ms ease;
        }
        .branch.drawn { stroke-dashoffset: 0; }
        @media (prefers-reduced-motion: reduce) {
          .branch { transition: none; stroke-dashoffset: 0; }
        }
      `}</style>

      {/* trunk: company -> super admin */}
      <path
        d="M240 30 V100"
        stroke="#2F5D45"
        strokeWidth="2"
        fill="none"
        className={`branch ${drawn ? "drawn" : ""}`}
      />

      {/* company node */}
      <rect x="170" y="4" width="140" height="34" rx="4" fill="#16241D" />
      <text x="240" y="26" textAnchor="middle" fill="#F4F5F1" fontSize="13" fontFamily="Inter, sans-serif">
        Your Company
      </text>

      {/* super admin node */}
      <rect x="176" y="100" width="128" height="34" rx="4" fill="#2F5D45" />
      <text x="240" y="122" textAnchor="middle" fill="#F4F5F1" fontSize="13" fontFamily="Inter, sans-serif">
        Super Admin (you)
      </text>

      {/* branches to employees */}
      <path
        d="M240 134 V160 M240 160 H120 M240 160 H240 M240 160 H360 M120 160 V190 M240 160 V190 M360 160 V190"
        stroke="#B98A2E"
        strokeWidth="1.5"
        fill="none"
        className={`branch ${drawn ? "drawn" : ""}`}
        style={{ transitionDelay: "300ms" }}
      />

      {/* employee nodes */}
      {[
        { x: 60, label: "Employee" },
        { x: 180, label: "Employee" },
        { x: 300, label: "Employee" },
      ].map((emp, i) => (
        <g key={i}>
          <rect x={emp.x} y="190" width="120" height="30" rx="4" fill="#FFFFFF" stroke="#DCDED6" />
          <text x={emp.x + 60} y="209" textAnchor="middle" fill="#16241D" fontSize="12" fontFamily="Inter, sans-serif">
            {emp.label}
          </text>
        </g>
      ))}

      {/* permission chips */}
      {[
        { x: 60, tag: "employee.view" },
        { x: 180, tag: "employee.create" },
        { x: 300, tag: "group.view" },
      ].map((chip, i) => (
        <g key={i}>
          <rect x={chip.x} y="234" width="120" height="24" rx="12" fill="#F4F5F1" stroke="#DCDED6" />
          <text
            x={chip.x + 60}
            y="250"
            textAnchor="middle"
            fill="#5C665F"
            fontSize="9.5"
            fontFamily="'JetBrains Mono', monospace"
          >
            {chip.tag}
          </text>
        </g>
      ))}
    </svg>
  );
}