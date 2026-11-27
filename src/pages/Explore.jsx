
import { useEffect, useMemo, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap
} from 'react-leaflet';
import {
  Search, MapPin, Compass, ArrowUpRight,
  Trees, Waves, Utensils, Palette, X
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './Explore.css';

const places = [
  {
    id: 1,
    name: 'Telineelapuram',
    district: 'Srikakulam',
    category: 'Nature',
    description: 'A village landscape known for its seasonal migratory bird habitat.',
    coordinates: [18.53, 84.12],
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
    tag: 'Birdlife and nature'
  },
  {
    id: 2,
    name: 'Ponduru',
    district: 'Srikakulam',
    category: 'Crafts',
    description: 'Explore the region associated with traditional Ponduru khadi weaving.',
    coordinates: [18.35, 83.75],
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800',
    tag: 'Traditional handloom'
  },
  {
    id: 3,
    name: 'Budithi',
    district: 'Srikakulam',
    category: 'Crafts',
    description: 'Discover the traditional metal craft heritage associated with Budithi.',
    coordinates: [18.37, 83.98],
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800',
    tag: 'Brass craft'
  },
  {
    id: 4,
    name: 'Kondakarla Ava',
    district: 'Anakapalli',
    category: 'Nature',
    description: 'A freshwater lake and wetland landscape with rich birdlife.',
    coordinates: [17.59, 82.98],
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
    tag: 'Lake and wetland'
  },
  {
    id: 5,
    name: 'Matsyagundam',
    district: 'Alluri Sitharama Raju',
    category: 'Nature',
    description: 'A riverside destination in the Eastern Ghats region.',
    coordinates: [18.38, 82.55],
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800',
    tag: 'River landscape'
  },
  {
    id: 6,
    name: 'Pichukalanka',
    district: 'Konaseema',
    category: 'Village Life',
    description: 'Explore the river-island landscapes and rural life of the Godavari region.',
    coordinates: [16.58, 81.95],
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
    tag: 'River island'
  },
  {
    id: 7,
    name: 'Dandigam',
    district: 'Parvathipuram Manyam',
    category: 'Nature',
    description: 'A candidate for nature discovery in the Eastern Ghats region. Verify access locally before visiting.',
    coordinates: [18.78, 83.10],
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
    tag: 'Nature discovery'
  }
];

const filters = [
  'All Places',
  'Nature',
  'Village Life',
  'Crafts',
  'Food'
];

function MapController({ selectedPlace }) {
  const map = useMap();

  useEffect(() => {
    if (selectedPlace) {
      map.flyTo(selectedPlace.coordinates, 11, {
        duration: 1.2
      });
    }
  }, [selectedPlace, map]);

  return null;
}

function Explore() {
  const [activeFilter, setActiveFilter] = useState('All Places');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);

  const filteredPlaces = useMemo(() => {
    return places.filter(place => {
      const matchesCategory =
        activeFilter === 'All Places' ||
        place.category === activeFilter;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        place.name.toLowerCase().includes(search) ||
        place.district.toLowerCase().includes(search) ||
        place.description.toLowerCase().includes(search) ||
        place.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  const categoryIcon = category => {
    if (category === 'Nature') return <Trees size={15} />;
    if (category === 'Village Life') return <Waves size={15} />;
    if (category === 'Crafts') return <Palette size={15} />;
    if (category === 'Food') return <Utensils size={15} />;
    return <MapPin size={15} />;
  };

  return (
    <div className="explore-page">

      <section className="explore-hero">
        <span className="explore-eyebrow">
          THE ROAD LESS TRAVELLED
        </span>

        <h1>
          Find places <span>beyond the usual.</span>
        </h1>

        <p>
          Discover overlooked destinations, local traditions
          and experiences across Andhra Pradesh.
        </p>

        <div className="explore-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search places, districts or experiences..."
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
          />

          {searchTerm && (
            <button onClick={() => setSearchTerm('')}>
              <X size={17} />
            </button>
          )}
        </div>
      </section>

      <section className="explore-content">

        <div className="explore-section-heading">
          <div>
            <span className="explore-eyebrow">DISCOVER ANDHRA</span>
            <h2>Hidden Gems Explorer</h2>
          </div>

          <span className="explore-place-count">
            {filteredPlaces.length} places
          </span>
        </div>

        <div className="explore-filters">
          {filters.map(filter => (
            <button
              key={filter}
              className={activeFilter === filter ? 'active' : ''}
              onClick={() => {
                setActiveFilter(filter);
                setSelectedPlace(null);
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="explore-map-layout">

          <div className="explore-map">
            <MapContainer
              center={[17.5, 82.8]}
              zoom={7}
              scrollWheelZoom={true}
              className="leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController selectedPlace={selectedPlace} />

              {filteredPlaces.map(place => (
                <CircleMarker
                  key={place.id}
                  center={place.coordinates}
                  radius={9}
                  pathOptions={{
                    color: '#ffffff',
                    weight: 2,
                    fillColor: '#315d45',
                    fillOpacity: 1
                  }}
                  eventHandlers={{
                    click: () => setSelectedPlace(place)
                  }}
                >
                  <Popup>
                    <strong>{place.name}</strong>
                    <br />
                    {place.district}
                    <br />
                    {place.category}
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>

            <div className="map-caption">
              <MapPin size={14} />
              Select a marker to explore a place
            </div>
          </div>

          <aside className="explore-place-list">
            <div className="place-list-heading">
              <div>
                <span className="explore-eyebrow">THE COLLECTION</span>
                <h3>Places to discover</h3>
              </div>
              <Compass size={21} />
            </div>

            {filteredPlaces.length > 0 ? (
              filteredPlaces.map(place => (
                <button
                  key={place.id}
                  className={`explore-place-item ${
                    selectedPlace?.id === place.id ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedPlace(place)}
                >
                  <img src={place.image} alt={place.name} />

                  <span className="place-item-content">
                    <strong>{place.name}</strong>
                    <small>{place.district}</small>
                    <span className="place-item-category">
                      {categoryIcon(place.category)}
                      {place.category}
                    </span>
                  </span>

                  <ArrowUpRight size={16} />
                </button>
              ))
            ) : (
              <div className="explore-no-results">
                <Search size={25} />
                <p>No matching places found.</p>
                <button onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('All Places');
                }}>
                  Clear filters
                </button>
              </div>
            )}
          </aside>

        </div>

        {selectedPlace && (
          <section className="selected-place-detail">
            <img
              src={selectedPlace.image}
              alt={selectedPlace.name}
            />

            <div className="selected-place-info">
              <span className="explore-eyebrow">
                {selectedPlace.tag}
              </span>

              <h2>{selectedPlace.name}</h2>

              <p className="selected-place-location">
                <MapPin size={15} />
                {selectedPlace.district}, Andhra Pradesh
              </p>

              <p>{selectedPlace.description}</p>

              <span className="prototype-note">
                Prototype listing · Details and access need local verification
              </span>
            </div>

            <button
              className="detail-close"
              onClick={() => setSelectedPlace(null)}
              aria-label="Close place details"
            >
              <X size={18} />
            </button>
          </section>
        )}

      </section>

      <section className="explore-bottom-banner">
        <span className="explore-eyebrow">DISCOVER DIFFERENTLY</span>
        <h2>Every destination has more to discover.</h2>
        <p>
          DETOUR connects travellers with lesser-known places,
          local makers and regional experiences.
        </p>
      </section>

    </div>
  );
}

export default Explore;
