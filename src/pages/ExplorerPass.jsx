
import { useState, useEffect } from 'react';
import {
  Compass, MapPin, Award, Star, Stamp,
  Lock, CheckCircle, Trophy, Sparkles
} from 'lucide-react';
import './ExplorerPass.css';

const destinations = [
  {
    id: 1,
    name: 'Telineelapuram',
    region: 'Srikakulam',
    category: 'Nature',
    icon: '🦩',
    description: 'Discover a peaceful bird habitat.'
  },
  {
    id: 2,
    name: 'Ponduru',
    region: 'Srikakulam',
    category: 'Crafts',
    icon: '🧵',
    description: 'Explore the tradition of Ponduru Khadi.'
  },
  {
    id: 3,
    name: 'Budithi',
    region: 'Srikakulam',
    category: 'Crafts',
    icon: '🏺',
    description: 'Discover traditional metal craftsmanship.'
  },
  {
    id: 4,
    name: 'Kondakarla Ava',
    region: 'Anakapalli',
    category: 'Nature',
    icon: '🌿',
    description: 'Explore a beautiful freshwater wetland.'
  },
  {
    id: 5,
    name: 'Matsyagundam',
    region: 'Alluri Sitharama Raju',
    category: 'Nature',
    icon: '🐟',
    description: 'Discover a unique natural setting.'
  },
  {
    id: 6,
    name: 'Pichukalanka',
    region: 'Konaseema',
    category: 'Village Life',
    icon: '🌴',
    description: 'Experience the charm of village landscapes.'
  },
  {
    id: 7,
    name: 'Dandigam',
    region: 'Parvathipuram Manyam',
    category: 'Nature',
    icon: '⛰️',
    description: 'Explore the Eastern Ghats landscape.'
  }
];

function ExplorerPass() {
  const [collected, setCollected] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('detour-explorer-stamps')
      ) || [];
    } catch {
      return [];
    }
  });

  const [selected, setSelected] = useState(null);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      'detour-explorer-stamps',
      JSON.stringify(collected)
    );
  }, [collected]);

  const collectStamp = (id) => {
    if (collected.includes(id)) return;

    setCollected(previous => [...previous, id]);
    setSelected(null);
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 2500);
  };

  const progress = Math.round(
    (collected.length / destinations.length) * 100
  );

  const getAchievement = () => {
    if (collected.length >= 7) return 'Andhra Explorer';
    if (collected.length >= 5) return 'Trail Seeker';
    if (collected.length >= 3) return 'Curious Traveller';
    if (collected.length >= 1) return 'First Discovery';
    return 'New Explorer';
  };

  return (
    <div className="pass-page">

      {/* HEADER */}

      <section className="pass-hero">
        <div className="pass-hero-content">
          <span className="pass-eyebrow">
            <Sparkles size={15} />
            YOUR PERSONAL JOURNEY
          </span>

          <h1>
            The Explorer
            <span> Passport.</span>
          </h1>

          <p>
            Every hidden place has a story. Collect digital
            stamps as you discover the unexplored corners
            of Andhra Pradesh.
          </p>

          <div className="pass-stats">
            <div>
              <strong>{collected.length}</strong>
              <span>Stamps Collected</span>
            </div>

            <div>
              <strong>{destinations.length}</strong>
              <span>Discoveries</span>
            </div>

            <div>
              <strong>{progress}%</strong>
              <span>Completion</span>
            </div>
          </div>
        </div>

        <div className="passport-art">
          <div className="passport-cover">
            <Compass size={55} strokeWidth={1.2} />
            <span>DETOUR</span>
            <h2>EXPLORER<br />PASSPORT</h2>
            <div className="passport-line" />
            <small>ANDHRA PRADESH</small>
            <Stamp size={38} className="passport-stamp" />
          </div>
        </div>
      </section>

      {/* PROGRESS */}

      <section className="pass-progress-section">
        <div className="pass-section-heading">
          <div>
            <span className="pass-label">YOUR JOURNEY SO FAR</span>
            <h2>Discovery Progress</h2>
          </div>

          <Trophy size={30} />
        </div>

        <div className="pass-progress-card">
          <div className="progress-info">
            <span>{getAchievement()}</span>
            <strong>{collected.length} / {destinations.length}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>
            {collected.length === destinations.length
              ? 'Congratulations! You have collected every discovery stamp.'
              : `${destinations.length - collected.length} more discoveries to complete your passport.`}
          </p>
        </div>
      </section>

      {/* ACHIEVEMENTS */}

      <section className="achievement-section">
        <div className="pass-section-heading">
          <div>
            <span className="pass-label">MILESTONES</span>
            <h2>Explorer Achievements</h2>
          </div>
        </div>

        <div className="achievement-grid">
          {[
            {
              title: 'First Discovery',
              count: 1,
              icon: '🌱',
              description: 'Collect your first stamp.'
            },
            {
              title: 'Curious Traveller',
              count: 3,
              icon: '🧭',
              description: 'Collect three discovery stamps.'
            },
            {
              title: 'Trail Seeker',
              count: 5,
              icon: '🏕️',
              description: 'Collect five discovery stamps.'
            },
            {
              title: 'Andhra Explorer',
              count: 7,
              icon: '🏆',
              description: 'Complete your passport.'
            }
          ].map((achievement, index) => {
            const unlocked = collected.length >= achievement.count;

            return (
              <div
                className={`achievement-card ${unlocked ? 'unlocked' : ''}`}
                key={index}
              >
                <div className="achievement-icon">
                  {unlocked ? achievement.icon : <Lock size={21} />}
                </div>

                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>

                <span className="achievement-status">
                  {unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* STAMP COLLECTION */}

      <section className="stamp-section">

        <div className="pass-section-heading">
          <div>
            <span className="pass-label">YOUR COLLECTION</span>
            <h2>Discovery Stamps</h2>
          </div>

          <span className="stamp-count">
            {collected.length} / {destinations.length}
          </span>
        </div>

        {showMessage && (
          <div className="stamp-success">
            <CheckCircle size={18} />
            Discovery stamp added to your passport!
          </div>
        )}

        <div className="stamp-grid">

          {destinations.map(place => {
            const isCollected = collected.includes(place.id);

            return (
              <div
                className={`stamp-card ${isCollected ? 'collected' : ''}`}
                key={place.id}
              >
                <div className="stamp-art">
                  {isCollected ? (
                    <>
                      <div className="stamp-circle">
                        <span>{place.icon}</span>
                        <small>DETOUR</small>
                        <strong>DISCOVERED</strong>
                      </div>
                      <CheckCircle className="stamp-check" size={20} />
                    </>
                  ) : (
                    <div className="locked-stamp">
                      <Lock size={24} />
                      <span>{place.icon}</span>
                    </div>
                  )}
                </div>

                <div className="stamp-details">
                  <span>{place.category}</span>
                  <h3>{place.name}</h3>
                  <p>
                    <MapPin size={13} />
                    {place.region}
                  </p>

                  {isCollected ? (
                    <button className="collected-button" disabled>
                      <CheckCircle size={15} />
                      Collected
                    </button>
                  ) : (
                    <button
                      className="collect-button"
                      onClick={() => setSelected(place)}
                    >
                      <Stamp size={15} />
                      Collect Stamp
                    </button>
                  )}
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* STAMP MODAL */}

      {selected && (
        <div
          className="pass-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="pass-modal"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="pass-modal-close"
              onClick={() => setSelected(null)}
            >
              ×
            </button>

            <div className="modal-stamp-icon">
              {selected.icon}
            </div>

            <span className="pass-label">NEW DISCOVERY</span>
            <h2>{selected.name}</h2>

            <p>{selected.description}</p>

            <div className="modal-location">
              <MapPin size={15} />
              {selected.region}, Andhra Pradesh
            </div>

            <button
              className="modal-collect-button"
              onClick={() => collectStamp(selected.id)}
            >
              <Stamp size={17} />
              Add to My Passport
            </button>

            <small>
              Prototype stamp — not verified through GPS.
            </small>
          </div>
        </div>
      )}

    </div>
  );
}

export default ExplorerPass;
