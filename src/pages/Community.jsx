
import { useMemo, useState } from 'react';
import {
  MapPin, PlusCircle, ShieldCheck, Clock, CheckCircle2,
  XCircle, Search, Send, Camera, Utensils, Palette,
  Mountain, X, ClipboardList
} from 'lucide-react';
import './Community.css';

const starterSubmissions = [
  {
    id: 1,
    title: 'A quiet nature spot near the village',
    location: 'Srikakulam, Andhra Pradesh',
    category: 'Hidden Place',
    description: 'A community-submitted example of a lesser-known nature location.',
    contributor: 'Demo Contributor',
    status: 'Pending'
  },
  {
    id: 2,
    title: 'Traditional village craft experience',
    location: 'Vizianagaram, Andhra Pradesh',
    category: 'Crafts',
    description: 'A sample suggestion about a local craft experience.',
    contributor: 'Demo Contributor',
    status: 'Pending'
  }
];

const categories = [
  'Hidden Place',
  'Food',
  'Crafts',
  'Culture',
  'Nature'
];

function Community() {
  const [submissions, setSubmissions] = useState(starterSubmissions);
  const [activeTab, setActiveTab] = useState('Submit a Discovery');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Hidden Place');
  const [description, setDescription] = useState('');
  const [contributor, setContributor] = useState('');

  const counts = useMemo(() => ({
    pending: submissions.filter(item => item.status === 'Pending').length,
    approved: submissions.filter(item => item.status === 'Approved').length,
    rejected: submissions.filter(item => item.status === 'Rejected').length
  }), [submissions]);

  const visibleSubmissions = submissions.filter(item => {
    const search = searchTerm.toLowerCase().trim();
    return (
      !search ||
      item.title.toLowerCase().includes(search) ||
      item.location.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search)
    );
  });

  const submitDiscovery = (event) => {
    event.preventDefault();

    const newSubmission = {
      id: Date.now(),
      title,
      location,
      category,
      description,
      contributor: contributor || 'Community Member',
      status: 'Pending'
    };

    setSubmissions(current => [newSubmission, ...current]);

    setTitle('');
    setLocation('');
    setCategory('Hidden Place');
    setDescription('');
    setContributor('');
    setShowForm(false);
    setFormMessage('Your discovery has been added to the review queue.');
    setActiveTab('My Submissions');
  };

  const updateStatus = (id, status) => {
    setSubmissions(current =>
      current.map(item =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const removeSubmission = (id) => {
    setSubmissions(current =>
      current.filter(item => item.id !== id)
    );
  };

  return (
    <div className="community-page">

      {/* HERO */}

      <section className="community-hero">
        <span className="community-eyebrow">
          DISCOVER TOGETHER · PRESERVE LOCAL STORIES
        </span>

        <h1>
          Every discovery begins <span>with someone.</span>
        </h1>

        <p>
          Know a place, food tradition or local craft that deserves
          more attention? Share its story and help others discover it.
        </p>

        <button
          className="community-primary-button"
          onClick={() => {
            setShowForm(true);
            setFormMessage('');
          }}
        >
          <PlusCircle size={17} />
          Share a discovery
        </button>
      </section>

      {/* DASHBOARD */}

      <section className="community-stats">

        <div className="community-stat">
          <Clock size={20} />
          <div>
            <strong>{counts.pending}</strong>
            <span>Awaiting review</span>
          </div>
        </div>

        <div className="community-stat">
          <CheckCircle2 size={20} />
          <div>
            <strong>{counts.approved}</strong>
            <span>Approved</span>
          </div>
        </div>

        <div className="community-stat">
          <XCircle size={20} />
          <div>
            <strong>{counts.rejected}</strong>
            <span>Not approved</span>
          </div>
        </div>

      </section>

      {/* NAVIGATION */}

      <section className="community-workspace">

        <div className="community-tabs">
          {['Submit a Discovery', 'My Submissions', 'Admin Review'].map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'active' : ''}
              onClick={() => {
                setActiveTab(tab);
                setFormMessage('');
              }}
            >
              {tab === 'Admin Review' && <ShieldCheck size={15} />}
              {tab}
            </button>
          ))}
        </div>

        {formMessage && (
          <div className="community-message">
            <CheckCircle2 size={17} />
            {formMessage}
          </div>
        )}

        {/* SUBMIT TAB */}

        {activeTab === 'Submit a Discovery' && (
          <div className="community-intro-card">
            <div className="community-intro-icon">
              <PlusCircle size={28} />
            </div>

            <div>
              <span className="community-eyebrow">YOUR STORY MATTERS</span>
              <h2>Know something worth discovering?</h2>
              <p>
                Share a lesser-known destination, regional dish,
                traditional craft or cultural experience.
                Our review prototype helps organise submissions.
              </p>

              <button
                className="community-primary-button"
                onClick={() => setShowForm(true)}
              >
                Submit your discovery <Send size={15} />
              </button>
            </div>
          </div>
        )}

        {/* MY SUBMISSIONS */}

        {activeTab === 'My Submissions' && (
          <div className="community-list-section">
            <div className="community-list-heading">
              <div>
                <span className="community-eyebrow">YOUR CONTRIBUTIONS</span>
                <h2>Submission history</h2>
              </div>
              <span>{submissions.length} entries</span>
            </div>

            {visibleSubmissions.length === 0 ? (
              <p className="community-empty">No submissions found.</p>
            ) : (
              visibleSubmissions.map(item => (
                <article className="submission-card" key={item.id}>
                  <div className="submission-card-main">
                    <span className="submission-category">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p><MapPin size={13} /> {item.location}</p>
                    <small>Submitted by {item.contributor}</small>
                  </div>

                  <span className={`submission-status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </article>
              ))
            )}
          </div>
        )}

        {/* ADMIN REVIEW */}

        {activeTab === 'Admin Review' && (
          <div className="community-list-section">
            <div className="community-list-heading">
              <div>
                <span className="community-eyebrow">MODERATION WORKSPACE</span>
                <h2>Review community submissions</h2>
              </div>
              <span>{counts.pending} pending</span>
            </div>

            <div className="community-admin-notice">
              <ShieldCheck size={19} />
              <p>
                Prototype admin panel. Anyone using this demo can access
                these controls. Real admin authentication is not connected.
              </p>
            </div>

            {submissions.filter(item => item.status === 'Pending').length === 0 ? (
              <div className="community-empty">
                <CheckCircle2 size={28} />
                <h3>All caught up!</h3>
                <p>There are no submissions awaiting review.</p>
              </div>
            ) : (
              submissions
                .filter(item => item.status === 'Pending')
                .map(item => (
                  <article className="admin-submission-card" key={item.id}>
                    <div className="submission-card-main">
                      <span className="submission-category">{item.category}</span>
                      <h3>{item.title}</h3>
                      <p><MapPin size={13} /> {item.location}</p>
                      <p>{item.description}</p>
                      <small>Submitted by {item.contributor}</small>
                    </div>

                    <div className="admin-actions">
                      <button
                        className="approve-button"
                        onClick={() => updateStatus(item.id, 'Approved')}
                      >
                        <CheckCircle2 size={15} /> Approve
                      </button>

                      <button
                        className="reject-button"
                        onClick={() => updateStatus(item.id, 'Rejected')}
                      >
                        <XCircle size={15} /> Reject
                      </button>
                    </div>
                  </article>
                ))
            )}

            <div className="community-history">
              <h3>Reviewed submissions</h3>
              {submissions.filter(item => item.status !== 'Pending').length === 0 ? (
                <p>No reviewed submissions yet.</p>
              ) : (
                submissions
                  .filter(item => item.status !== 'Pending')
                  .map(item => (
                    <div className="reviewed-item" key={item.id}>
                      <span>{item.title}</span>
                      <span className={`submission-status ${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                      <button
                        onClick={() => removeSubmission(item.id)}
                        aria-label="Remove submission"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))
              )}
            </div>
          </div>
        )}

      </section>

      {/* SUBMISSION FORM */}

      {showForm && (
        <div
          className="community-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="community-form-modal"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="community-close"
              onClick={() => setShowForm(false)}
            >
              <X size={19} />
            </button>

            <span className="community-eyebrow">ADD TO THE DETOUR COMMUNITY</span>
            <h2>Share your discovery</h2>
            <p className="community-form-description">
              Tell us about a place or experience worth exploring.
            </p>

            <form onSubmit={submitDiscovery}>

              <label htmlFor="discovery-title">Discovery name</label>
              <input
                id="discovery-title"
                value={title}
                onChange={event => setTitle(event.target.value)}
                placeholder="e.g. A hidden village viewpoint"
                required
              />

              <label htmlFor="discovery-location">Location</label>
              <input
                id="discovery-location"
                value={location}
                onChange={event => setLocation(event.target.value)}
                placeholder="Village, district, Andhra Pradesh"
                required
              />

              <label htmlFor="discovery-category">Category</label>
              <select
                id="discovery-category"
                value={category}
                onChange={event => setCategory(event.target.value)}
              >
                {categories.map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <label htmlFor="discovery-description">Tell us its story</label>
              <textarea
                id="discovery-description"
                value={description}
                onChange={event => setDescription(event.target.value)}
                placeholder="What makes this discovery special?"
                rows="4"
                required
              />

              <label htmlFor="discovery-contributor">Your display name (optional)</label>
              <input
                id="discovery-contributor"
                value={contributor}
                onChange={event => setContributor(event.target.value)}
                placeholder="Your name or community name"
              />

              <button className="community-primary-button" type="submit">
                Submit for review <Send size={15} />
              </button>

            </form>
          </div>
        </div>
      )}

      {/* FOOTNOTE */}

      <div className="community-footnote">
        <ClipboardList size={16} />
        <span>
          Demo mode: submissions and review decisions are held in browser
          memory and reset when the page is refreshed.
        </span>
      </div>

    </div>
  );
}

export default Community;
