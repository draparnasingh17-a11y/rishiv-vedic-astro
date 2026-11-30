import React, { useState } from 'react';
import type { ChartHouseSlot } from '../astrology/vedicEngine';
import { PLANETS } from '../data/vedicConstants';
import type { Language } from '../i18n/translations';

interface NorthIndianChartProps {
  houses: ChartHouseSlot[];
  personName: string;
  chartType: 'D1' | 'D9' | 'Moon';
  lang: Language;
}

interface HouseGeometry {
  houseNumber: number;
  points: string;
  rashiPos: [number, number];
  planetCenter: [number, number];
  maxPerRow: number;
}

const HOUSE_GEOMETRIES: HouseGeometry[] = [
  {
    houseNumber: 1,
    points: '200,14 293,107 200,200 107,107',
    rashiPos: [200, 182],
    planetCenter: [200, 100],
    maxPerRow: 3,
  },
  {
    houseNumber: 2,
    points: '14,14 200,14 107,107',
    rashiPos: [107, 90],
    planetCenter: [107, 46],
    maxPerRow: 3,
  },
  {
    houseNumber: 3,
    points: '14,14 107,107 14,200',
    rashiPos: [88, 111],
    planetCenter: [47, 107],
    maxPerRow: 2,
  },
  {
    houseNumber: 4,
    points: '14,200 107,107 200,200 107,293',
    rashiPos: [178, 204],
    planetCenter: [100, 200],
    maxPerRow: 3,
  },
  {
    houseNumber: 5,
    points: '14,200 107,293 14,386',
    rashiPos: [88, 297],
    planetCenter: [47, 293],
    maxPerRow: 2,
  },
  {
    houseNumber: 6,
    points: '14,386 107,293 200,386',
    rashiPos: [107, 319],
    planetCenter: [107, 355],
    maxPerRow: 3,
  },
  {
    houseNumber: 7,
    points: '200,200 293,293 200,386 107,293',
    rashiPos: [200, 227],
    planetCenter: [200, 300],
    maxPerRow: 3,
  },
  {
    houseNumber: 8,
    points: '200,386 293,293 386,386',
    rashiPos: [293, 319],
    planetCenter: [293, 355],
    maxPerRow: 3,
  },
  {
    houseNumber: 9,
    points: '386,200 293,293 386,386',
    rashiPos: [312, 297],
    planetCenter: [353, 293],
    maxPerRow: 2,
  },
  {
    houseNumber: 10,
    points: '200,200 293,107 386,200 293,293',
    rashiPos: [222, 204],
    planetCenter: [300, 200],
    maxPerRow: 3,
  },
  {
    houseNumber: 11,
    points: '386,14 293,107 386,200',
    rashiPos: [312, 111],
    planetCenter: [353, 107],
    maxPerRow: 2,
  },
  {
    houseNumber: 12,
    points: '200,14 386,14 293,107',
    rashiPos: [293, 90],
    planetCenter: [293, 46],
    maxPerRow: 3,
  },
];

export const NorthIndianChart: React.FC<NorthIndianChartProps> = ({
  houses,
  personName,
  chartType,
  lang,
}) => {
  const [selectedHouse, setSelectedHouse] = useState<number>(1);
  const activeHouse = houses.find((h) => h.houseNumber === selectedHouse) || houses[0];

  const ascLabel =
    chartType === 'D9'
      ? lang === 'hi'
        ? 'नवमांश'
        : 'D9'
      : chartType === 'Moon'
        ? lang === 'hi'
          ? 'चंद्र'
          : 'Moon'
        : lang === 'hi'
          ? 'लग्न'
          : 'Asc';

  const ariaLabel =
    chartType === 'D9'
      ? lang === 'hi'
        ? `${personName} का उत्तर भारतीय नवमांश (D9) चक्र`
        : `North Indian Navamsha D9 Chart for ${personName}`
      : chartType === 'Moon'
        ? lang === 'hi'
          ? `${personName} की उत्तर भारतीय चंद्र कुंडली`
          : `North Indian Moon Chart (Chandra Kundali) for ${personName}`
        : lang === 'hi'
          ? `${personName} की उत्तर भारतीय लग्न (D1) कुंडली`
          : `North Indian Lagna D1 Chart for ${personName}`;

  const testId =
    chartType === 'D9'
      ? 'navamsha-chart'
      : chartType === 'Moon'
        ? 'moon-chart'
        : 'north-indian-chart';

  return (
    <div className="space-y-3" data-testid={testId}>
      <div className="w-full max-w-[360px] mx-auto aspect-square">
        <svg viewBox="0 0 400 400" role="img" aria-label={ariaLabel} className="w-full h-full select-none">
          <rect
            x="6"
            y="6"
            width="388"
            height="388"
            rx="10"
            fill="#FFFDF9"
            stroke="#E7D8C3"
            strokeWidth="1.5"
          />

          {HOUSE_GEOMETRIES.map((geom) => {
            const houseData = houses[geom.houseNumber - 1];
            const isSelected = selectedHouse === geom.houseNumber;

            const planetTokens = houseData.planets.map((p) => {
              const meta = PLANETS[p.key];
              const abbr = lang === 'hi' ? meta.abbrHi : meta.abbrEn;
              return {
                key: p.key,
                label: p.retrograde && p.key !== 'Ra' && p.key !== 'Ke' ? `${abbr}*` : abbr,
              };
            });

            const rows: typeof planetTokens[] = [];
            for (let i = 0; i < planetTokens.length; i += geom.maxPerRow) {
              rows.push(planetTokens.slice(i, i + geom.maxPerRow));
            }

            const lineHeight = 17;
            const startY = geom.planetCenter[1] - ((rows.length - 1) * lineHeight) / 2;

            return (
              <g
                key={geom.houseNumber}
                onClick={() => setSelectedHouse(geom.houseNumber)}
                className="cursor-pointer"
              >
                <polygon
                  points={geom.points}
                  fill={isSelected ? '#FFF3E0' : 'transparent'}
                  stroke="#D97706"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                  className="transition-colors duration-150 hover:fill-[#FFF8F0]"
                />

                <text
                  x={geom.rashiPos[0]}
                  y={geom.rashiPos[1]}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill={isSelected ? '#C2410C' : '#A16D11'}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {houseData.rashiNumber}
                </text>

                {geom.houseNumber === 1 && (
                  <text
                    x={200}
                    y={37}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill="#B45309"
                  >
                    {ascLabel}
                  </text>
                )}

                {rows.map((row, rowIdx) => (
                  <text
                    key={rowIdx}
                    x={geom.planetCenter[0]}
                    y={startY + rowIdx * lineHeight + 4}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="700"
                    fill="#1C1917"
                  >
                    {row.map((token, idx) => (
                      <tspan
                        key={token.key}
                        fill={
                          token.key === 'Su' || token.key === 'Ma'
                            ? '#C2410C'
                            : token.key === 'Ra' || token.key === 'Ke'
                              ? '#4338CA'
                              : '#1C1917'
                        }
                      >
                        {idx > 0 ? '  ' : ''}
                        {token.label}
                      </tspan>
                    ))}
                  </text>
                ))}
              </g>
            );
          })}

          <rect
            x="14"
            y="14"
            width="372"
            height="372"
            fill="none"
            stroke="#C2410C"
            strokeWidth="1.8"
          />
        </svg>
      </div>

      <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
        <div className="font-medium text-stone-800">
          {lang === 'hi'
            ? `भाव ${activeHouse.houseNumber} · ${activeHouse.rashi.hi} (${activeHouse.rashiNumber})`
            : `House ${activeHouse.houseNumber} · ${activeHouse.rashi.en} (${activeHouse.rashi.sanskrit})`}
        </div>
        <div className="text-stone-600">
          {activeHouse.planets.length > 0
            ? activeHouse.planets
                .map((p) => {
                  const meta = PLANETS[p.key];
                  return lang === 'hi'
                    ? `${meta.hi} (${p.formattedDegree})`
                    : `${meta.en} (${p.formattedDegree})`;
                })
                .join(' · ')
            : lang === 'hi'
              ? 'इस भाव में कोई ग्रह नहीं'
              : 'No planets placed'}
        </div>
      </div>
    </div>
  );
};
