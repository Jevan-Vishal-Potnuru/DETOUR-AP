
import { useState } from 'react';

import {
  Compass, Search, MapPin, Play,
  Store, Utensils, Mountain, Menu, X, ArrowRight,
  Globe, Sparkles, Route, Users, Award
} from 'lucide-react';

import './App.css';

import Reels from './pages/Reels';
import Explore from './pages/Explore';
import RouteDiscovery from './pages/RouteDiscovery';
import Marketplace from './pages/Marketplace';
import Taste from './pages/Taste';
import Community from './pages/Community';
import ExplorerPass from './pages/ExplorerPass';

function App() {
  const [activeTab, setActiveTab] = useState('Discover');
  const [language, setLanguage] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const translations = {
    en: {
      nav: [
        'Discover',
        'Reels',
        'Explore Map',
        'Smart Routes',
        'Local Treasures',
        'Taste of Andhra',
        'Community',
        'Explorer Pass'
      ],
      start: 'Start Exploring',
      eyebrow: 'BEYOND THE ORDINARY',
      title1: 'The world is full of',
      title2: 'hidden wonders.',
      description:
        'Discover the places others pass by. Meet local storytellers, taste authentic flavours and experience Andhra Pradesh beyond the usual destinations.',
      search: 'Search hidden places, food, experiences...',
      discover: 'Discover',
      note: 'Exploring the unexplored corners of Andhra Pradesh',
      featured: 'FEATURED DISCOVERY',
      imageTitle: 'Find your own way.',
      imageDescription: 'There is more beyond the destination.',
      exploreDifferently: 'Explore differently',
      exploreNew: 'Discover something new',
      nextDiscovery: 'YOUR NEXT DISCOVERY',
      exploreExperience: 'Explore by experience',
      viewAll: 'View all',
      stories: 'STORIES FROM THE LOCALS',
      storiesTitle: 'See it through their eyes.',
      exploreReels: 'Explore Reels',
      everyPlace: 'Every place has a story.',
      reelsDescription:
        'Discover short videos from local travellers, artisans and food creators.',
      localStories: 'Explore local stories',
      routeLabel: 'DISCOVER MORE ALONG THE WAY',
      routeTitle: 'Take the road less travelled.',
      routeDescription:
        'Find overlooked destinations and local experiences around your journey.',
      smartRoutes: 'Discover smart routes',
      communityLabel: 'BUILT BY THE COMMUNITY',
      communityTitle: 'Your discovery could inspire someone.',
      communityDescription:
        'Share overlooked places, local food and traditional experiences with the DETOUR community.',
      share: 'Share a discovery',
      footer: 'Discover Beyond the Destination.',
      footerNote: 'Made for the unexplored corners of Andhra Pradesh.'
    },

    te: {
      nav: [
        'అన్వేషించండి',
        'వీడియోలు',
        'ప్రదేశాల మ్యాప్',
        'స్మార్ట్ మార్గాలు',
        'స్థానిక సంపద',
        'ఆంధ్ర రుచులు',
        'సమాజం',
        'అన్వేషణ పాస్'
      ],
      start: 'ప్రారంభించండి',
      eyebrow: 'సాధారణానికి మించి',
      title1: 'ఈ ప్రపంచం నిండా',
      title2: 'దాగివున్న అద్భుతాలు.',
      description:
        'ఇతరులు దాటివెళ్లే ప్రదేశాలను కనుగొనండి. స్థానిక కథకులను కలవండి, నిజమైన రుచులను ఆస్వాదించండి, సాధారణ పర్యాటక ప్రదేశాలకు మించి ఆంధ్రప్రదేశ్‌ను అనుభవించండి.',
      search: 'దాగివున్న ప్రదేశాలు, ఆహారం, అనుభవాలను వెతకండి...',
      discover: 'కనుగొనండి',
      note: 'ఆంధ్రప్రదేశ్‌లోని తెలియని ప్రదేశాలను అన్వేషించండి',
      featured: 'ప్రత్యేక అన్వేషణ',
      imageTitle: 'మీ దారిని మీరే కనుగొనండి.',
      imageDescription: 'గమ్యస్థానానికి మించి ఇంకా ఎంతో ఉంది.',
      exploreDifferently: 'కొత్తగా అన్వేషించండి',
      exploreNew: 'కొత్తదాన్ని కనుగొనండి',
      nextDiscovery: 'మీ తదుపరి అన్వేషణ',
      exploreExperience: 'అనుభవాల ద్వారా అన్వేషించండి',
      viewAll: 'అన్నీ చూడండి',
      stories: 'స్థానికుల కథలు',
      storiesTitle: 'వారి కళ్లతో ప్రపంచాన్ని చూడండి.',
      exploreReels: 'వీడియోలను చూడండి',
      everyPlace: 'ప్రతి ప్రదేశానికీ ఒక కథ ఉంది.',
      reelsDescription:
        'స్థానిక ప్రయాణికులు, కళాకారులు మరియు ఆహార సృష్టికర్తల చిన్న వీడియోలను చూడండి.',
      localStories: 'స్థానిక కథలను చూడండి',
      routeLabel: 'మీ ప్రయాణ మార్గంలో మరిన్ని కనుగొనండి',
      routeTitle: 'ఎక్కువగా ప్రయాణించని దారిలో సాగండి.',
      routeDescription:
        'మీ ప్రయాణ మార్గంలో మరుగునపడిన ప్రదేశాలు మరియు స్థానిక అనుభవాలను కనుగొనండి.',
      smartRoutes: 'స్మార్ట్ మార్గాలను కనుగొనండి',
      communityLabel: 'సమాజం నిర్మించిన వేదిక',
      communityTitle: 'మీ అన్వేషణ మరొకరికి స్ఫూర్తి కావచ్చు.',
      communityDescription:
        'మరుగునపడిన ప్రదేశాలు, స్థానిక ఆహారం మరియు సంప్రదాయ అనుభవాలను DETOUR సమాజంతో పంచుకోండి.',
      share: 'మీ అన్వేషణను పంచుకోండి',
      footer: 'గమ్యస్థానానికి మించి అన్వేషించండి.',
      footerNote: 'ఆంధ్రప్రదేశ్‌లోని తెలియని ప్రదేశాల కోసం రూపొందించబడింది.'
    }
  };

  const t = translations[language];

  const categories = [
    {
      name: language === 'en' ? 'Hidden Gems' : 'దాగివున్న ప్రదేశాలు',
      icon: Mountain
    },
    {
      name: language === 'en' ? 'Local Food' : 'స్థానిక ఆహారం',
      icon: Utensils
    },
    {
      name: language === 'en' ? 'Handicrafts' : 'హస్తకళలు',
      icon: Store
    },
    {
      name: language === 'en' ? 'Culture' : 'సంస్కృతి',
      icon: Globe
    }
  ];

  const originalTabs = [
    'Discover',
    'Reels',
    'Explore Map',
    'Smart Routes',
    'Local Treasures',
    'Taste of Andhra',
    'Community',
    'Explorer Pass'
  ];

  const openExplore = () => setActiveTab('Explore Map');

  return (
    <div className="app">

      {/* NAVIGATION */}

      <nav className="navbar">

        <a
          className="brand"
          href="#"
          onClick={event => {
            event.preventDefault();
            setActiveTab('Discover');
            setMobileMenuOpen(false);
          }}
        >
          <Compass size={30} />
          <span>DETOUR<span className="brand-dot">.</span></span>
        </a>

        <div className="nav-links">

          {originalTabs.map((tab, index) => (

            <button
              key={tab}
              className={activeTab === tab ? 'nav-link active' : 'nav-link'}
              onClick={() => {
                setActiveTab(tab);
                setMobileMenuOpen(false);
              }}
            >
              {t.nav[index]}
            </button>

          ))}

        </div>

        <button
          className="language-button"
          onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
          title="Change language"
        >
          <Globe size={16} />
          {language === 'en' ? 'తెలుగు' : 'English'}
        </button>

        <button
          className="menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="mobile-menu-panel">
          {originalTabs.map((tab, index) => (
            <button
              key={tab}
              className={activeTab === tab ? 'mobile-nav-link active' : 'mobile-nav-link'}
              onClick={() => {
                setActiveTab(tab);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {t.nav[index]}
              <ArrowRight size={15} />
            </button>
          ))}
        </div>
      )}

      {/* MAIN CONTENT */}

      <main>

        {activeTab === 'Reels' ? (
          <Reels />
        ) : activeTab === 'Explore Map' ? (
          <Explore />
        ) : activeTab === 'Smart Routes' ? (
          <RouteDiscovery />
        ) : activeTab === 'Local Treasures' ? (
          <Marketplace />
        ) : activeTab === 'Taste of Andhra' ? (
          <Taste />
        ) : activeTab === 'Community' ? (
          <Community />
        ) : activeTab === 'Explorer Pass' ? (
          <ExplorerPass />
        ) : (

          <>

            {/* HOMEPAGE HERO */}

            <section className="hero">

              <div className="hero-content">

                <div className="eyebrow">
                  <Sparkles size={15} />
                  {t.eyebrow}
                </div>

                <h1>
                  {t.title1}<br />
                  <span>{t.title2}</span>
                </h1>

                <p>{t.description}</p>

                <div className="search-box">
                  <Search size={20} />

                  <input placeholder={t.search} />

                  <button onClick={openExplore}>
                    {t.discover}
                  </button>
                </div>

                <div className="hero-note">
                  <MapPin size={15} />
                  {t.note}
                </div>

              </div>

              <div className="hero-visual">

                <div className="hero-image">
                  <div className="image-label">
                    <span>{t.featured}</span>
                    <h3>{t.imageTitle}</h3>
                    <p>{t.imageDescription}</p>
                  </div>
                </div>

                <div className="floating-card">
                  <Compass size={22} />
                  <div>
                    <strong>{t.exploreDifferently}</strong>
                    <span>{t.exploreNew}</span>
                  </div>
                </div>

              </div>

            </section>

            {/* CATEGORIES */}

            <section className="categories-section">

              <div className="section-heading">
                <div>
                  <span className="section-label">{t.nextDiscovery}</span>
                  <h2>{t.exploreExperience}</h2>
                </div>

                <a
                  href="#"
                  onClick={event => {
                    event.preventDefault();
                    openExplore();
                  }}
                >
                  {t.viewAll} <ArrowRight size={16} />
                </a>
              </div>

              <div className="category-grid">

                {categories.map(({ name, icon: Icon }, index) => (

                  <button
                    className="category-card"
                    key={index}
                    onClick={() => {
                      if (index === 2) {
                        setActiveTab('Local Treasures');
                      } else if (index === 1) {
                        setActiveTab('Taste of Andhra');
                      } else {
                        setActiveTab('Explore Map');
                      }
                    }}
                  >
                    <Icon size={25} />
                    <span>{name}</span>
                    <ArrowRight size={16} className="category-arrow" />
                  </button>

                ))}

              </div>

            </section>

            {/* REELS */}

            <section className="reels-section">

              <div className="section-heading">
                <div>
                  <span className="section-label">{t.stories}</span>
                  <h2>{t.storiesTitle}</h2>
                </div>

                <a
                  href="#"
                  onClick={event => {
                    event.preventDefault();
                    setActiveTab('Reels');
                  }}
                >
                  {t.exploreReels} <ArrowRight size={16} />
                </a>
              </div>

              <div className="reels-placeholder">
                <div className="play-circle">
                  <Play fill="currentColor" />
                </div>

                <h3>{t.everyPlace}</h3>

                <p>{t.reelsDescription}</p>

                <button onClick={() => setActiveTab('Reels')}>
                  {t.localStories}
                </button>
              </div>

            </section>

            {/* SMART ROUTES BANNER */}

            <section className="discovery-banner">

              <div>
                <span className="section-label">{t.routeLabel}</span>
                <h2>{t.routeTitle}</h2>

                <p>{t.routeDescription}</p>

                <button
                  className="explore-button"
                  onClick={() => setActiveTab('Smart Routes')}
                >
                  {t.smartRoutes} <Route size={16} />
                </button>
              </div>

              <Compass size={65} strokeWidth={1} />

            </section>

            {/* COMMUNITY BANNER */}

            <section className="discovery-banner">

              <div>
                <span className="section-label">{t.communityLabel}</span>
                <h2>{t.communityTitle}</h2>

                <p>{t.communityDescription}</p>

                <button
                  className="explore-button"
                  onClick={() => setActiveTab('Community')}
                >
                  {t.share} <Users size={16} />
                </button>
              </div>

              <Users size={65} strokeWidth={1} />

            </section>

            {/* EXPLORER PASS BANNER */}

            <section className="discovery-banner">

              <div>
                <span className="section-label">
                  {language === 'en' ? 'COLLECT YOUR DISCOVERIES' : 'మీ అన్వేషణలను సేకరించండి'}
                </span>

                <h2>
                  {language === 'en'
                    ? 'Every journey deserves a stamp.'
                    : 'ప్రతి ప్రయాణానికి ఒక గుర్తు.'}
                </h2>

                <p>
                  {language === 'en'
                    ? 'Collect digital stamps and celebrate every hidden place you discover.'
                    : 'మీరు కనుగొనే ప్రతి కొత్త ప్రదేశానికి డిజిటల్ స్టాంపులను సేకరించండి.'}
                </p>

                <button
                  className="explore-button"
                  onClick={() => setActiveTab('Explorer Pass')}
                >
                  {language === 'en' ? 'Open Explorer Pass' : 'అన్వేషణ పాస్ తెరవండి'}
                  <Award size={16} />
                </button>
              </div>

              <Award size={65} strokeWidth={1} />

            </section>

          </>

        )}

      </main>

      {/* FOOTER */}

      <footer>

        <a
          className="brand"
          href="#"
          onClick={event => {
            event.preventDefault();
            setActiveTab('Discover');
          }}
        >
          <Compass size={24} />
          DETOUR.
        </a>

        <p>{t.footer}</p>

        <span>{t.footerNote}</span>

      </footer>

    </div>
  );
}

export default App;
