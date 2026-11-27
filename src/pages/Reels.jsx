
import { useState, useRef, useEffect } from 'react';
import {
  Heart, MapPin, Play, X, Volume2, VolumeX,
  Bookmark, Search, UserRound, ArrowLeft,
  Users, Camera, ArrowUpRight, MessageCircle,
  Share2, Send, Plus, Upload
} from 'lucide-react';
import './Reels.css';

const demoVideo =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

const categories = [
  'All Stories', 'Hidden Places', 'Local Food', 'Artisans', 'Culture'
];

const creatorsData = [
  {
    id: 1,
    name: 'DETOUR Discoveries',
    location: 'Andhra Pradesh',
    bio: 'Exploring overlooked destinations and sharing the stories that make Andhra Pradesh special.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'
  },
  {
    id: 2,
    name: 'Local Stories',
    location: 'Konaseema',
    bio: 'Sharing village life, river landscapes and local communities.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300'
  },
  {
    id: 3,
    name: 'Andhra Artisans',
    location: 'Srikakulam',
    bio: 'Celebrating traditional crafts and handmade textiles.',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300'
  },
  {
    id: 4,
    name: 'Taste of Andhra',
    location: 'Andhra Pradesh',
    bio: 'Discovering regional recipes and authentic Andhra flavours.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300'
  },
  {
    id: 5,
    name: 'Village Makers',
    location: 'Budithi, Srikakulam',
    bio: 'Introducing local makers and traditional skills.',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300'
  },
  {
    id: 6,
    name: 'Hidden Andhra',
    location: 'Eastern Ghats',
    bio: 'Finding quieter landscapes and lesser-known natural places.',
    avatar: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=300'
  }
];

const reelsData = [
  {
    id: 1,
    title: 'A hidden paradise',
    location: 'Dandigam, Parvathipuram Manyam',
    category: 'Hidden Nature',
    creator: 'DETOUR Discoveries',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700',
    description: 'Discover the quieter natural corners of Andhra Pradesh.',
    likes: 124
  },
  {
    id: 2,
    title: 'Life beside the river',
    location: 'Pichukalanka, Konaseema',
    category: 'Village Life',
    creator: 'Local Stories',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700',
    description: 'Experience the peaceful beauty of river island life.',
    likes: 98
  },
  {
    id: 3,
    title: 'Tradition in every thread',
    location: 'Ponduru, Srikakulam',
    category: 'Handicrafts',
    creator: 'Andhra Artisans',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=700',
    description: 'Explore the traditional hand-spun khadi heritage.',
    likes: 210
  },
  {
    id: 4,
    title: 'A taste of tradition',
    location: 'Rural Andhra Pradesh',
    category: 'Local Food',
    creator: 'Taste of Andhra',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700',
    description: 'Discover authentic regional flavours and local kitchens.',
    likes: 176
  },
  {
    id: 5,
    title: 'Stories of brass',
    location: 'Budithi, Srikakulam',
    category: 'Local Treasures',
    creator: 'Village Makers',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=700',
    description: 'Meet the traditional brass artisans of Budithi.',
    likes: 145
  },
  {
    id: 6,
    title: 'Into the green',
    location: 'Eastern Ghats, Andhra Pradesh',
    category: 'Viewpoints',
    creator: 'Hidden Andhra',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=700',
    description: 'Find beautiful landscapes beyond popular destinations.',
    likes: 189
  }
];

function Reels() {
  const [userReels, setUserReels] = useState([]);
  const allReels = [...userReels, ...reelsData];

  const [selectedReel, setSelectedReel] = useState(null);
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [liked, setLiked] = useState([]);
  const [saved, setSaved] = useState([]);
  const [followedCreators, setFollowedCreators] = useState([]);
  const [muted, setMuted] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All Stories');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentDraft, setCommentDraft] = useState('');
  const [comments, setComments] = useState({
    1: [{ id: 1, name: 'Travel Explorer', text: 'What a beautiful place!' }],
    2: [{ id: 2, name: 'Nature Lover', text: 'The river views look peaceful.' }],
    3: [],
    4: [{ id: 3, name: 'Food Stories', text: 'Would love to try this!' }],
    5: [],
    6: []
  });

  const [showUpload, setShowUpload] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadLocation, setUploadLocation] = useState('');
  const [uploadCategory, setUploadCategory] = useState('Hidden Nature');
  const [uploadCreator, setUploadCreator] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadVideo, setUploadVideo] = useState(null);
  const [uploadVideoUrl, setUploadVideoUrl] = useState('');
  const [uploadCover, setUploadCover] = useState(null);
  const [uploadCoverUrl, setUploadCoverUrl] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');

  const objectUrls = useRef([]);
  const wheelLock = useRef(false);
  const touchStartY = useRef(0);

  useEffect(() => {
    return () => {
      objectUrls.current.forEach(url => URL.revokeObjectURL(url));
    };
  }, []);

  const toggleLike = id => {
    setLiked(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const toggleSave = id => {
    setSaved(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const toggleFollow = id => {
    setFollowedCreators(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const openCreator = creatorName => {
    const existing = creatorsData.find(item => item.name === creatorName);
    const creator = existing || {
      id: `community-${creatorName}`,
      name: creatorName,
      location: 'Andhra Pradesh',
      bio: 'A community contributor sharing local stories with DETOUR.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'
    };

    setSelectedReel(null);
    setShowComments(false);
    setSelectedCreator(creator);
  };

  const creatorReels = selectedCreator
    ? allReels.filter(reel => reel.creator === selectedCreator.name)
    : [];

  const categoryFilteredReels = allReels.filter(reel => {
    if (activeCategory === 'All Stories') return true;

    if (activeCategory === 'Hidden Places') {
      return ['Hidden Nature', 'Village Life', 'Viewpoints'].includes(reel.category);
    }

    if (activeCategory === 'Artisans') {
      return ['Handicrafts', 'Local Treasures'].includes(reel.category);
    }

    if (activeCategory === 'Culture') {
      return ['Village Life', 'Handicrafts', 'Local Treasures'].includes(reel.category);
    }

    return reel.category === activeCategory;
  });

  const filteredReels = categoryFilteredReels.filter(reel => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch = !search || [
      reel.title, reel.location, reel.category,
      reel.creator, reel.description
    ].some(value => value.toLowerCase().includes(search));

    const matchesSaved = !showSavedOnly || saved.includes(reel.id);
    return matchesSearch && matchesSaved;
  });

  const changeReel = direction => {
    if (!selectedReel) return;

    const currentIndex = filteredReels.findIndex(
      reel => reel.id === selectedReel.id
    );

    const nextIndex = currentIndex + direction;

    if (nextIndex >= 0 && nextIndex < filteredReels.length) {
      setSelectedReel(filteredReels[nextIndex]);
      setShowComments(false);
    }
  };

  const handleWheel = event => {
    if (wheelLock.current || Math.abs(event.deltaY) < 25) return;

    wheelLock.current = true;
    changeReel(event.deltaY > 0 ? 1 : -1);

    setTimeout(() => {
      wheelLock.current = false;
    }, 650);
  };

  const handleTouchStart = event => {
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = event => {
    const difference =
      touchStartY.current - event.changedTouches[0].clientY;

    if (Math.abs(difference) > 50) {
      changeReel(difference > 0 ? 1 : -1);
    }
  };

  const addComment = event => {
    event.preventDefault();
    const text = commentDraft.trim();

    if (!text || !selectedReel) return;

    const newComment = {
      id: Date.now(),
      name: 'You',
      text
    };

    setComments(previous => ({
      ...previous,
      [selectedReel.id]: [
        ...(previous[selectedReel.id] || []),
        newComment
      ]
    }));

    setCommentDraft('');
  };

  const shareReel = async () => {
    if (!selectedReel) return;

    const shareData = {
      title: `DETOUR - ${selectedReel.title}`,
      text: `${selectedReel.title} — ${selectedReel.location}. Discover with DETOUR.`,
      url: `${window.location.origin}${window.location.pathname}#reel-${selectedReel.id}`
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `${shareData.text} ${shareData.url}`
        );
        alert('Story link copied!');
      } else {
        alert('Sharing is not supported in this browser.');
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        alert('Unable to share this story right now.');
      }
    }
  };

  const resetUploadForm = () => {
    setUploadTitle('');
    setUploadLocation('');
    setUploadCategory('Hidden Nature');
    setUploadCreator('');
    setUploadDescription('');
    setUploadVideo(null);
    setUploadVideoUrl('');
    setUploadCover(null);
    setUploadCoverUrl('');
    setUploadError('');
  };

  const handleVideoSelect = event => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setUploadError('Please select a valid video file.');
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      setUploadError('Video must be 100 MB or smaller for this demo.');
      event.target.value = '';
      return;
    }

    const url = URL.createObjectURL(file);
    objectUrls.current.push(url);

    setUploadVideo(file);
    setUploadVideoUrl(url);
    setUploadError('');
  };

  const handleCoverSelect = event => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid cover image.');
      return;
    }

    const url = URL.createObjectURL(file);
    objectUrls.current.push(url);

    setUploadCover(file);
    setUploadCoverUrl(url);
    setUploadError('');
  };

  const publishStory = event => {
    event.preventDefault();
    setUploadError('');
    setUploadSuccess('');

    if (!uploadTitle.trim() || !uploadLocation.trim() ||
        !uploadCreator.trim() || !uploadVideo) {
      setUploadError('Please complete all required fields and choose a video.');
      return;
    }

    const newStory = {
      id: `community-${Date.now()}`,
      title: uploadTitle.trim(),
      location: uploadLocation.trim(),
      category: uploadCategory,
      creator: uploadCreator.trim(),
      image: uploadCoverUrl ||
        'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700',
      videoUrl: uploadVideoUrl,
      description: uploadDescription.trim() ||
        'A community story shared through DETOUR.',
      likes: 0,
      isCommunityUpload: true
    };

    setUserReels(previous => [newStory, ...previous]);
    setActiveCategory('All Stories');
    setSearchTerm('');
    setShowSavedOnly(false);
    setShowUpload(false);
    resetUploadForm();
    setUploadSuccess('Your story has been added to the feed!');
  };

  return (
    <div className="reels-page">

      {selectedCreator ? (
        <section className="creator-profile-page">
          <button
            className="creator-back"
            onClick={() => setSelectedCreator(null)}
          >
            <ArrowLeft size={17} /> Back to stories
          </button>

          <div className="creator-profile-card">
            <img
              src={selectedCreator.avatar}
              alt={selectedCreator.name}
              className="creator-profile-avatar"
            />

            <div className="creator-profile-info">
              <span className="reels-eyebrow">DETOUR COMMUNITY CREATOR</span>
              <h1>{selectedCreator.name}</h1>
              <p className="creator-profile-location">
                <MapPin size={15} /> {selectedCreator.location}
              </p>
              <p className="creator-bio">{selectedCreator.bio}</p>

              <div className="creator-stats">
                <span><Camera size={16} /> {creatorReels.length} Stories</span>
                <span><Users size={16} /> Community Creator</span>
              </div>

              <button
                className={`creator-follow ${
                  followedCreators.includes(selectedCreator.id) ? 'following' : ''
                }`}
                onClick={() => toggleFollow(selectedCreator.id)}
              >
                {followedCreators.includes(selectedCreator.id)
                  ? 'Following'
                  : 'Follow Creator'}
              </button>
            </div>
          </div>

          <div className="creator-stories-heading">
            <div>
              <span className="reels-eyebrow">CREATOR COLLECTION</span>
              <h2>Published stories</h2>
            </div>
            <span>{creatorReels.length} stories</span>
          </div>

          <div className="reels-grid">
            {creatorReels.map(reel => (
              <article
                className="reel-card"
                key={reel.id}
                onClick={() => setSelectedReel(reel)}
              >
                <img src={reel.image} alt={reel.title} />
                <div className="reel-card-overlay">
                  <span className="reel-category">{reel.category}</span>
                  <div className="reel-card-bottom">
                    <h3>{reel.title}</h3>
                    <p><MapPin size={13} /> {reel.location}</p>
                    <span className="watch-label">
                      <Play size={14} fill="currentColor" /> Watch story
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <>
          <div className="reels-heading">
            <span className="reels-eyebrow">REAL PEOPLE. REAL PLACES.</span>
            <h1>Discover through <span>stories.</span></h1>
            <p>Every overlooked place has a story waiting to be told.</p>
          </div>

          <section className="creators-section">
            <div className="creators-section-heading">
              <div>
                <span className="reels-eyebrow">THE PEOPLE BEHIND THE STORIES</span>
                <h2>Meet our creators</h2>
              </div>
              <span className="creators-count">{creatorsData.length} creators</span>
            </div>

            <div className="creators-grid">
              {creatorsData.map(creator => (
                <button
                  className="creator-card"
                  key={creator.id}
                  onClick={() => openCreator(creator.name)}
                >
                  <img src={creator.avatar} alt={creator.name} />
                  <span className="creator-card-name">{creator.name}</span>
                  <span className="creator-card-location">
                    <MapPin size={12} /> {creator.location}
                  </span>
                  <span className="creator-card-link">
                    View profile <ArrowUpRight size={13} />
                  </span>
                </button>
              ))}
            </div>
          </section>

          <div className="community-upload-banner">
            <div>
              <span className="reels-eyebrow">YOUR STORY MATTERS</span>
              <h2>Know a place worth discovering?</h2>
              <p>Share a short video and introduce it to the DETOUR community.</p>
            </div>
            <button onClick={() => {
              setUploadSuccess('');
              setShowUpload(true);
            }}>
              <Plus size={17} /> Upload a story
            </button>
          </div>

          {uploadSuccess && (
            <p className="upload-success-message">{uploadSuccess}</p>
          )}

          <div className="reels-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search places, stories, creators..."
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm('')}>
                <X size={17} />
              </button>
            )}
          </div>

          <div className="reels-toolbar">
            <div className="reels-categories">
              {categories.map(category => (
                <button
                  key={category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedReel(null);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              className={`saved-stories-toggle ${showSavedOnly ? 'active' : ''}`}
              onClick={() => setShowSavedOnly(!showSavedOnly)}
            >
              <Bookmark size={15} /> Saved ({saved.length})
            </button>
          </div>

          <div className="reels-results">
            {showSavedOnly ? 'Your saved stories' : `${filteredReels.length} stories found`}
          </div>

          <div className="reels-grid">
            {filteredReels.length > 0 ? (
              filteredReels.map(reel => (
                <article
                  className="reel-card"
                  key={reel.id}
                  onClick={() => {
                    setSelectedReel(reel);
                    setShowComments(false);
                  }}
                >
                  <img src={reel.image} alt={reel.title} />
                  <div className="reel-card-overlay">
                    <span className="reel-category">{reel.category}</span>
                    <div className="reel-card-bottom">
                      <h3>{reel.title}</h3>
                      <p><MapPin size={13} /> {reel.location}</p>
                      <button
                        className="reel-creator-link"
                        onClick={event => {
                          event.stopPropagation();
                          openCreator(reel.creator);
                        }}
                      >
                        <UserRound size={13} /> {reel.creator}
                      </button>
                      <span className="watch-label">
                        <Play size={14} fill="currentColor" /> Watch story
                      </span>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="reels-empty">
                <Search size={35} />
                <h3>{showSavedOnly ? 'No saved stories yet' : 'No stories found'}</h3>
                <p>
                  {showSavedOnly
                    ? 'Open a story and tap Save to add it here.'
                    : 'Try another place, creator or keyword.'}
                </p>
                <button onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All Stories');
                  setShowSavedOnly(false);
                }}>
                  Show all stories
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {showUpload && (
        <div className="upload-modal-backdrop" onClick={() => setShowUpload(false)}>
          <section
            className="upload-modal"
            onClick={event => event.stopPropagation()}
          >
            <div className="upload-modal-heading">
              <div>
                <span className="reels-eyebrow">COMMUNITY CONTRIBUTION</span>
                <h2>Share a story</h2>
              </div>
              <button onClick={() => setShowUpload(false)}>
                <X size={20} />
              </button>
            </div>

            <form className="upload-form" onSubmit={publishStory}>
              <label>
                Story title *
                <input
                  value={uploadTitle}
                  onChange={event => setUploadTitle(event.target.value)}
                  placeholder="e.g. A quiet waterfall near my village"
                  maxLength={70}
                  required
                />
              </label>

              <label>
                Location *
                <input
                  value={uploadLocation}
                  onChange={event => setUploadLocation(event.target.value)}
                  placeholder="Village, district, Andhra Pradesh"
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Creator name *
                <input
                  value={uploadCreator}
                  onChange={event => setUploadCreator(event.target.value)}
                  placeholder="Your name or creator name"
                  maxLength={40}
                  required
                />
              </label>

              <label>
                Category *
                <select
                  value={uploadCategory}
                  onChange={event => setUploadCategory(event.target.value)}
                >
                  <option value="Hidden Nature">Hidden Nature</option>
                  <option value="Village Life">Village Life</option>
                  <option value="Viewpoints">Viewpoints</option>
                  <option value="Local Food">Local Food</option>
                  <option value="Handicrafts">Handicrafts</option>
                  <option value="Local Treasures">Local Treasures</option>
                </select>
              </label>

              <label>
                Short description
                <textarea
                  value={uploadDescription}
                  onChange={event => setUploadDescription(event.target.value)}
                  placeholder="Tell viewers what makes this place or experience special..."
                  rows={3}
                  maxLength={250}
                />
              </label>

              <label className="upload-file-label">
                <Upload size={18} />
                <span>
                  **Choose video * **
                  <small>{uploadVideo ? uploadVideo.name : 'MP4 or other browser-supported video · Max 100 MB'}</small>
                </span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoSelect}
                  required
                />
              </label>

              {uploadVideoUrl && (
                <video
                  className="upload-video-preview"
                  src={uploadVideoUrl}
                  controls
                />
              )}

              <label className="upload-file-label">
                <Camera size={18} />
                <span>
                  **Choose cover image**
                  <small>{uploadCover ? uploadCover.name : 'Optional thumbnail image'}</small>
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverSelect}
                />
              </label>

              {uploadCoverUrl && (
                <img
                  className="upload-cover-preview"
                  src={uploadCoverUrl}
                  alt="Selected cover preview"
                />
              )}

              {uploadError && <p className="upload-error">{uploadError}</p>}

              <p className="upload-demo-note">
                Demo mode: your video is previewed in this browser only. It is not uploaded to a server or shared with other visitors.
              </p>

              <button className="publish-story-button" type="submit">
                <Upload size={17} /> Publish story to demo feed
              </button>
            </form>
          </section>
        </div>
      )}

      {selectedReel && (
        <div
          className="reel-viewer"
          onClick={() => {
            setSelectedReel(null);
            setShowComments(false);
          }}
        >
          <button
            className="viewer-close"
            onClick={() => {
              setSelectedReel(null);
              setShowComments(false);
            }}
          >
            <X />
          </button>

          <div
            className="viewer-content"
            onClick={event => event.stopPropagation()}
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="viewer-video">
              <video
                key={selectedReel.id}
                src={selectedReel.videoUrl || demoVideo}
                poster={selectedReel.image}
                autoPlay
                loop
                muted={muted}
                playsInline
                controls
              />

              <div className="viewer-info">
                <span>{selectedReel.category}</span>
                <h2>{selectedReel.title}</h2>
                <p>{selectedReel.description}</p>
                <p className="viewer-location">
                  <MapPin size={15} /> {selectedReel.location}
                </p>
                <button
                  className="viewer-creator-link"
                  onClick={() => openCreator(selectedReel.creator)}
                >
                  <UserRound size={14} /> By {selectedReel.creator}
                </button>
                {!selectedReel.videoUrl && (
                  <small>Demo footage – replace with local creator videos.</small>
                )}
                {selectedReel.isCommunityUpload && (
                  <small>Community video · Local browser demo</small>
                )}
              </div>
            </div>

            <div className="viewer-actions">
              <button
                onClick={() => toggleLike(selectedReel.id)}
                className={liked.includes(selectedReel.id) ? 'is-liked' : ''}
              >
                <Heart fill={liked.includes(selectedReel.id) ? 'currentColor' : 'none'} />
                <span>{selectedReel.likes + (liked.includes(selectedReel.id) ? 1 : 0)}</span>
              </button>

              <button
                onClick={() => toggleSave(selectedReel.id)}
                className={saved.includes(selectedReel.id) ? 'is-saved' : ''}
              >
                <Bookmark fill={saved.includes(selectedReel.id) ? 'currentColor' : 'none'} />
                <span>{saved.includes(selectedReel.id) ? 'Saved' : 'Save'}</span>
              </button>

              <button onClick={() => setShowComments(!showComments)}>
                <MessageCircle />
                <span>{(comments[selectedReel.id] || []).length} Comments</span>
              </button>

              <button onClick={shareReel}>
                <Share2 />
                <span>Share</span>
              </button>

              <button onClick={() => setMuted(!muted)}>
                {muted ? <VolumeX /> : <Volume2 />}
                <span>Sound</span>
              </button>

              <button onClick={() => {
                setSelectedReel(null);
                alert('Map discovery will be connected in a later development stage.');
              }}>
                <MapPin />
                <span>Explore</span>
              </button>
            </div>

            {showComments && (
              <section className="comments-panel">
                <div className="comments-header">
                  <div>
                    <span className="reels-eyebrow">COMMUNITY</span>
                    <h3>Comments</h3>
                  </div>
                  <button
                    className="comments-close"
                    onClick={() => setShowComments(false)}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="comments-list">
                  {(comments[selectedReel.id] || []).length > 0 ? (
                    comments[selectedReel.id].map(comment => (
                      <div className="comment-item" key={comment.id}>
                        <div className="comment-avatar">
                          {comment.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{comment.name}</strong>
                          <p>{comment.text}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="no-comments">
                      No comments yet. Start the conversation!
                    </p>
                  )}
                </div>

                <form className="comment-form" onSubmit={addComment}>
                  <input
                    value={commentDraft}
                    onChange={event => setCommentDraft(event.target.value)}
                    placeholder="Write a comment..."
                    maxLength={300}
                  />
                  <button type="submit" disabled={!commentDraft.trim()}>
                    <Send size={17} />
                  </button>
                </form>
              </section>
            )}

            <p className="scroll-hint">
              Scroll or swipe to discover the next story
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reels;
