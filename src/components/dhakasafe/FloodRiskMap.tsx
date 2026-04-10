import React, { useState } from 'react'
import { MapContainer, TileLayer, Polygon, Popup, Polyline, Marker } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix default icons
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

const ZONES = [
  { name: 'Demra', name_bn: 'ডেমরা', risk: 'HIGH', color: '#EF4444', coords: [[23.71,90.47],[23.73,90.49],[23.72,90.50],[23.70,90.48]] as [number,number][] },
  { name: 'Rayer Bazar', name_bn: 'রায়েরবাজার', risk: 'HIGH', color: '#EF4444', coords: [[23.74,90.35],[23.76,90.37],[23.75,90.38],[23.73,90.36]] as [number,number][] },
  { name: 'Wari', name_bn: 'ওয়ারি', risk: 'HIGH', color: '#EF4444', coords: [[23.72,90.42],[23.73,90.44],[23.72,90.45],[23.70,90.43]] as [number,number][] },
  { name: 'Mirpur', name_bn: 'মিরপুর', risk: 'MODERATE', color: '#F59E0B', coords: [[23.80,90.34],[23.82,90.36],[23.81,90.37],[23.79,90.35]] as [number,number][] },
  { name: 'Motijheel', name_bn: 'মতিঝিল', risk: 'MODERATE', color: '#F59E0B', coords: [[23.72,90.40],[23.74,90.42],[23.73,90.43],[23.71,90.41]] as [number,number][] },
  { name: 'Gulshan', name_bn: 'গুলশান', risk: 'LOW', color: '#10B981', coords: [[23.78,90.41],[23.80,90.43],[23.79,90.44],[23.77,90.42]] as [number,number][] },
  { name: 'Uttara', name_bn: 'উত্তরা', risk: 'LOW', color: '#10B981', coords: [[23.86,90.38],[23.88,90.40],[23.87,90.41],[23.85,90.39]] as [number,number][] },
]

const EVAC_ROUTES: [number, number][][] = [
  [[23.71,90.47],[23.74,90.44],[23.78,90.41]],
  [[23.74,90.35],[23.77,90.37],[23.80,90.39]],
  [[23.72,90.42],[23.75,90.40],[23.78,90.41]],
]

const FloodRiskMap = () => {
  const [showFlood, setShowFlood] = useState(true)
  const [showEvac, setShowEvac] = useState(true)

  return (
    <div className="relative">
      <MapContainer center={[23.8103, 90.4125]} zoom={12} className="h-[400px] w-full rounded-2xl" scrollWheelZoom={false}>
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution='&copy; CartoDB' />

        {showFlood && ZONES.map(zone => (
          <Polygon key={zone.name} positions={zone.coords}
            pathOptions={{ color: zone.color, fillColor: zone.color, fillOpacity: 0.3, weight: 2 }}>
            <Popup>
              <div className="text-sm">
                <p className="font-bold">{zone.name} ({zone.name_bn})</p>
                <p style={{ color: zone.color }}>Risk: {zone.risk}</p>
                <p className="text-xs mt-1">Evacuate to nearest safe zone</p>
              </div>
            </Popup>
          </Polygon>
        ))}

        {showEvac && EVAC_ROUTES.map((route, i) => (
          <Polyline key={i} positions={route}
            pathOptions={{ color: '#10B981', weight: 3, dashArray: '10 6' }} />
        ))}
      </MapContainer>

      {/* Layer Toggles */}
      <div className="absolute top-3 right-3 z-[1000] glass p-2 space-y-1">
        <label className="flex items-center gap-2 text-xs cursor-pointer">
          <input type="checkbox" checked={showFlood} onChange={() => setShowFlood(!showFlood)} className="rounded" />
          Flood Zones
        </label>
        <label className="flex items-center gap-2 text-xs cursor-pointer">
          <input type="checkbox" checked={showEvac} onChange={() => setShowEvac(!showEvac)} className="rounded" />
          Evac Routes
        </label>
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] glass p-2">
        <p className="text-xs font-medium mb-1">Risk Level</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs"><span className="w-3 h-3 rounded-full bg-red-500" /> HIGH</div>
          <div className="flex items-center gap-2 text-xs"><span className="w-3 h-3 rounded-full bg-yellow-500" /> MODERATE</div>
          <div className="flex items-center gap-2 text-xs"><span className="w-3 h-3 rounded-full bg-green-500" /> LOW</div>
          <div className="flex items-center gap-2 text-xs"><span className="w-1 h-3 border-l-2 border-dashed border-green-500" /> Evacuation</div>
        </div>
      </div>
    </div>
  )
}

export default React.memo(FloodRiskMap)
