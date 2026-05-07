'use client';

import React, { useState } from 'react';
import { 
  ComposableMap, 
  Geographies, 
  Geography, 
  Marker 
} from 'react-simple-maps';
import { useDashboardStore } from '@/lib/store';
import { MOCK_REGIONS } from '@/lib/mockData';
import Card from '../ui/Card';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const ThreatMap: React.FC = () => {
  const dashboardMode = useDashboardStore((state) => state.dashboardMode);
  const setSelectedRegion = useDashboardStore((state) => state.setSelectedRegion);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  return (
    <div className="col-span-12 lg:col-span-8">
      <Card title={dashboardMode === 'government' ? "National Threat Monitoring" : "Global Threat Distribution"}>
        <div className="relative h-[400px] w-full bg-slate-50 rounded-lg overflow-hidden border border-slate-200">
          <ComposableMap 
            projectionConfig={{ scale: 140, center: [0, 20] }}
            style={{ width: "100%", height: "100%" }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }: { geographies: any[] }) =>
                geographies.map((geo: any) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#E2E8F0"
                    stroke="#FFFFFF"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "#CBD5E1", outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {MOCK_REGIONS.map(({ id, name, riskScore, lat, lng, severity }) => (
              <Marker key={id} coordinates={[lng, lat]}>
                <circle 
                  r={ riskScore / 10 } 
                  fill={
                    severity === 'HIGH' ? '#EF4444' : 
                    severity === 'MEDIUM' ? '#F59E0B' : '#22C55E'
                  } 
                  fillOpacity={0.6}
                  stroke="#FFF"
                  strokeWidth={2}
                  className={severity === 'HIGH' ? 'animate-pulse-threat cursor-pointer' : 'cursor-pointer'}
                  onMouseEnter={() => setHoveredRegion(name)}
                  onMouseLeave={() => setHoveredRegion(null)}
                  onClick={() => setSelectedRegion(name)}
                />
              </Marker>
            ))}
          </ComposableMap>

          {/* Tooltip */}
          {hoveredRegion && (
            <div className="absolute top-4 left-4 bg-navy text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-xl animate-in fade-in zoom-in duration-200">
              {hoveredRegion}
            </div>
          )}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 flex flex-col gap-2 bg-white/80 backdrop-blur p-3 rounded-lg border border-border-color shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-high" />
              <span className="text-[10px] font-bold text-text-body">HIGH RISK</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-medium" />
              <span className="text-[10px] font-bold text-text-body">ELEVATED</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-low" />
              <span className="text-[10px] font-bold text-text-body">STABLE</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ThreatMap;
