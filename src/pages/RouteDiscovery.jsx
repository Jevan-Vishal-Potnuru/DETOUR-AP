
import { useMemo, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Polyline
} from 'react-leaflet';

import {
  MapPin, Search, Route, Trees, Utensils,
  Palette, ArrowRight, Compass, Flag
} from 'lucide-react';

import 'leaflet/dist/leaflet.css';
import './RouteDiscovery.css';

const journeys = [
  {
    id: 1,
    name: 'Srikakulam Discovery Trail',
    from: 'Srikakulam',
    to: 'Vizianagaram',
    origin: [18.2949, 83.8938],
    destination: [18.1165, 83.4115],
    description: 'Explore regional crafts and lesser-known experiences around the Srikakulam region.',
    stops: [
      {
        id: 1,
        name: 'Ponduru',
        district: 'Srikakulam',
        category: 'Crafts',
        coordinates: [18.35, 83.75],
        description: 'Discover the traditional handloom heritage associated with Ponduru.',
        tag: 'Traditional khadi'
      },
      {
        id: 2,
        name: 'Budithi',
        district: 'Srikakulam',
        category: 'Crafts',
        coordinates: [18.37, 83.98],
        description: 'Explore the metal craft traditions associated with Budithi.',
        tag: 'Local craftsmanship'
      }
    ]
  },
  {
    id: 2,
    name: 'Anakapalli Nature Trail',
    from: 'Visakhapatnam',
    to: 'Anakapalli',
    origin: [17.6868, 83.2185],
    destination: [17.6913, 83.0039],
    description: 'Find a quieter wetland and nature experience near the Anakapalli region.',
    stops: [
      {
        id: 3,
        name: 'Kondakarla Ava',
        district: 'Anakapalli',
        category: 'Nature',
        coordinates: [17.59, 82.98],
        description: 'Explore a freshwater lake and wetland landscape known for birdlife.',
        tag: 'Lake and birdlife'
      }
    ]
  },
  {
    id: 3,
    name: 'Konaseema Discovery Trail',
    from: 'Rajahmundry',
    to: 'Amalapuram',
    origin: [17.0005, 81.804],
    destination: [16.5787, 82.006],
    description: 'Discover the rural landscapes and river-island experiences of the Godavari region.',
    stops: [
      {
        id: 4,
        name: 'Pichukalanka',
        district: 'Konaseema',
        category: 'Village Life',
        coordinates: [16.58, 81.95],
        description: 'Explore river-island landscapes and local village life.',
        tag: 'Godavari countryside'
      }
    ]
  }
];

const categories = ['All', 'Nature', 'Crafts', 'Village Life', 'Food'];

function RouteDiscovery() {
  const [activeJourney, setActiveJourney] = useState(journeys[0]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStop, setSelectedStop] = useState(null);

  const filteredStops = useMemo(() => {
    return activeJourney.stops.filter(stop => {
      const matchesCategory =
        activeCategory === 'All' ||
        stop.category === activeCategory;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        stop.name.toLowerCase().includes(search) ||
        stop.district.toLowerCase().includes(search) ||
        stop.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeJourney, activeCategory, searchTerm]);

  const routeLine = [
    activeJourney.origin,
    ...activeJourney.stops.map(stop => stop.coordinates),
    activeJourney.destination
  ];

  const categoryIcon = category => {
    if (category === 'Nature') return <Trees size={16} />;
    if (category === 'Crafts') return <Palette size={16} />;
    if (category === 'Food') return <Utensils size={16} />;
    return <MapPin size={16} />;
  };

  return (
    <div className="route-page">

      {/* HERO */}

      <section className="route-hero">
        <span className="route-eyebrow">
          DISCOVER MORE ALONG THE WAY
        </span>

        <h1>
          Your journey has <span>hidden stories.</span>
        </h1>

        <p>
          Don't just travel from one destination to another.
          Discover local experiences, traditional crafts and
          overlooked places along your journey.
        </p>
      </section>

      {/* JOURNEY SELECTOR */}

      <section className="journey-selector">

        <div className="journey-selector-heading">
          <div>
            <span className="route-eyebrow">PLAN YOUR DISCOVERY</span>
            <h2>Choose a journey</h2>
          </div>

          <Route size={25} />
        </div>

        <div className="journey-options">
          {journeys.map(journey => (
            <button
              key={journey.id}
              className={
                activeJourney.id === journey.id
                  ? 'journey-option active'
                  : 'journey-option'
              }
              onClick={() => {
                setActiveJourney(journey);
                setSelectedStop(null);
                setActiveCategory('All');
                setSearchTerm('');
              }}
            >
              <span className="journey-option-icon">
                <Compass size={19} />
              </span>

              <span className="journey-option-text">
                <strong>{journey.name}</strong>
                <small>{journey.from} → {journey.to}</small>
              </span>

              <ArrowRight size={17} />
            </button>
          ))}
        </div>

      </section>

      {/* JOURNEY OVERVIEW */}

      <section className="journey-overview">

        <div className="journey-point">
          <span className="journey-point-icon">
            <MapPin size={18} />
          </span>

          <div>
            <small>STARTING POINT</small>
            <strong>{activeJourney.from}</strong>
          </div>
        </div>

        <div className="journey-connector">
          <span></span>
          <Route size={19} />
          <span></span>
        </div>

        <div className="journey-point">
          <span className="journey-point-icon destination">
            <Flag size={18} />
          </span>

          <div>
            <small>DESTINATION</small>
            <strong>{activeJourney.to}</strong>
          </div>
        </div>

      </section>

      {/* ROUTE DESCRIPTION */}

      <section className="route-description">
        <SparklesIcon />

        <div>
          <strong>{activeJourney.name}</strong>
          <p>{activeJourney.description}</p>
        </div>
      </section>

      {/* MAP AND STOPS */}

      <section className="route-discovery-section">

        <div className="route-section-heading">
          <div>
            <span className="route-eyebrow">YOUR DETOUR STOPS</span>
            <h2>Discover along the way</h2>
          </div>

          <span className="route-stop-count">
            {filteredStops.length} suggestions
          </span>
        </div>

        <div className="route-filters">

          {categories.map(category => (
            <button
              key={category}
              className={
                activeCategory === category ? 'active' : ''
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        <div className="route-map-layout">

          {/* MAP */}

          <div className="route-map-container">

            <MapContainer
              key={activeJourney.id}
              center={activeJourney.origin}
              zoom={9}
              scrollWheelZoom={true}
              className="route-map"
            >

              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Polyline
                positions={routeLine}
                pathOptions={{
                  color: '#ae8049',
                  weight: 4,
                  dashArray: '9 9'
                }}
              />

              <CircleMarker
                center={activeJourney.origin}
                radius={9}
                pathOptions={{
                  color: '#ffffff',
                  weight: 2,
                  fillColor: '#315d45',
                  fillOpacity: 1
                }}
              >
                <Popup>
                  <strong>Starting point</strong>
                  <br />
                  {activeJourney.from}
                </Popup>
              </CircleMarker>

              <CircleMarker
                center={activeJourney.destination}
                radius={9}
                pathOptions={{
                  color: '#ffffff',
                  weight: 2,
                  fillColor: '#ae8049',
                  fillOpacity: 1
                }}
              >
                <Popup>
                  <strong>Destination</strong>
                  <br />
                  {activeJourney.to}
                </Popup>
              </CircleMarker>

              {activeJourney.stops.map(stop => (
                <CircleMarker
                  key={stop.id}
                  center={stop.coordinates}
                  radius={10}
                  pathOptions={{
                    color: '#ffffff',
                    weight: 2,
                    fillColor: '#497d61',
                    fillOpacity: 1
                  }}
                  eventHandlers={{
                    click: () => setSelectedStop(stop)
                  }}
                >
                  <Popup>
                    <strong>{stop.name}</strong>
                    <br />
                    {stop.category}
                  </Popup>
                </CircleMarker>
              ))}

            </MapContainer>

            <div className="route-map-label">
              <Route size={14} />
              Discovery corridor preview — not road navigation
            </div>

          </div>

          {/* STOP LIST */}

          <div className="route-stop-list">

            <div className="route-list-heading">
              <h3>Recommended discoveries</h3>
              <span>{filteredStops.length}</span>
            </div>

            <div className="route-search">
              <Search size={17} />

              <input
                placeholder="Search stops..."
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
              />
            </div>

            {filteredStops.length > 0 ? (

              filteredStops.map(stop => (

                <button
                  key={stop.id}
                  className={
                    selectedStop?.id === stop.id
                      ? 'route-stop-card selected'
                      : 'route-stop-card'
                  }
                  onClick={() => setSelectedStop(stop)}
                >

                  <span className="route-stop-icon">
                    {categoryIcon(stop.category)}
                  </span>

                  <span className="route-stop-content">
                    <strong>{stop.name}</strong>
                    <small>{stop.district}</small>
                    <span>{stop.tag}</span>
                  </span>

                  <ArrowRight size={16} />

                </button>

              ))

            ) : (

              <div className="route-empty">
                <Search size={24} />
                <p>No matching discoveries.</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('All');
                  }}
                >
                  Clear filters
                </button>
              </div>

            )}

          </div>

        </div>

      </section>

      {/* SELECTED STOP */}

      {selectedStop && (

        <section className="route-selected-detail">

          <div className="route-selected-icon">
            {categoryIcon(selectedStop.category)}
          </div>

          <div>
            <span className="route-eyebrow">
              {selectedStop.tag}
            </span>

            <h2>{selectedStop.name}</h2>

            <p className="route-selected-location">
              <MapPin size={14} />
              {selectedStop.district}, Andhra Pradesh
            </p>

            <p>{selectedStop.description}</p>

            <small>
              Prototype suggestion · Verify local access and conditions before visiting.
            </small>
          </div>

          <button
            onClick={() => setSelectedStop(null)}
            className="route-selected-close"
          >
            ×
          </button>

        </section>

      )}

      {/* BOTTOM BANNER */}

      <section className="route-bottom-banner">
        <span className="route-eyebrow">
          THE DETOUR EXPERIENCE
        </span>

        <h2>The best discoveries aren't always the destinations.</h2>

        <p>
          Find local stories, explore overlooked places and
          make every journey more meaningful.
        </p>
      </section>

    </div>
  );
}

function SparklesIcon() {
  return (
    <span className="route-description-icon">
      <Compass size={22} />
    </span>
  );
}

export default RouteDiscovery;
