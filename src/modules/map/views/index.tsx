import React from 'react'
import { Card } from 'antd'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'

const containerStyle = {
  width: '100%',
  height: '600px',
  borderRadius: '0.5rem',
}

const center = {
  lat: 40.712776,
  lng: -74.005974,
}

const locations = [
  { lat: 40.712776, lng: -74.005974, title: 'New York City' },
  { lat: 34.052235, lng: -118.243683, title: 'Los Angeles' },
  { lat: 41.878113, lng: -87.629799, title: 'Chicago' },
  { lat: 29.760427, lng: -95.369804, title: 'Houston' },
  { lat: 33.448376, lng: -112.074036, title: 'Phoenix' },
]

const Map: React.FC = () => {
  return (
    <div className="map-page">
      <Card className="shadow-lg border-0" bodyStyle={{ padding: 0 }}>
        <div className="relative w-full rounded-lg overflow-hidden">
          <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={5}
              options={{
                styles: [
                  {
                    featureType: 'administrative',
                    elementType: 'labels.text.fill',
                    stylers: [{ color: '#444444' }],
                  },
                  {
                    featureType: 'landscape',
                    elementType: 'all',
                    stylers: [{ color: '#f2f2f2' }],
                  },
                  {
                    featureType: 'poi',
                    elementType: 'all',
                    stylers: [{ visibility: 'off' }],
                  },
                  {
                    featureType: 'road',
                    elementType: 'all',
                    stylers: [{ saturation: -100 }, { lightness: 45 }],
                  },
                  {
                    featureType: 'road.highway',
                    elementType: 'all',
                    stylers: [{ visibility: 'simplified' }],
                  },
                  {
                    featureType: 'water',
                    elementType: 'all',
                    stylers: [{ color: '#4299e1' }, { visibility: 'on' }],
                  },
                ],
              }}
            >
              {locations.map((location, index) => (
                <Marker key={index} position={location} title={location.title} />
              ))}
            </GoogleMap>
          </LoadScript>
          <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg">
            <h4 className="text-lg font-bold text-gray-700 mb-2">Office Locations</h4>
            <ul className="text-sm text-gray-600">
              {locations.map((loc, index) => (
                <li key={index} className="py-1 flex items-center">
                  <span className="w-2 h-2 bg-indigo-410 rounded-full mr-2"></span>
                  {loc.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Map
