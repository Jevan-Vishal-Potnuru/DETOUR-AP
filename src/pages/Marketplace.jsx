
import { useMemo, useState } from 'react';
import {
  Search, Heart, ArrowRight, ArrowLeft, Store,
  MapPin, ShoppingBag, X, Send, Palette,
  Shirt, Home, Sparkles
} from 'lucide-react';
import './Marketplace.css';

const products = [
  {
    id: 1,
    name: 'Ponduru Khadi Fabric',
    category: 'Handloom',
    price: 850,
    artisan: 'Ponduru Weaving Community',
    location: 'Ponduru, Srikakulam',
    description: 'A sample listing inspired by Ponduru’s traditional hand-spun and handwoven khadi heritage.',
    image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=900',
    tag: 'Regional textile'
  },
  {
    id: 2,
    name: 'Budithi Brassware',
    category: 'Brassware',
    price: 1200,
    artisan: 'Budithi Craft Community',
    location: 'Budithi, Srikakulam',
    description: 'A demonstration listing representing the distinctive metal craft traditions associated with Budithi.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900',
    tag: 'Traditional metal craft'
  },
  {
    id: 3,
    name: 'Handwoven Cotton Stole',
    category: 'Handloom',
    price: 650,
    artisan: 'Andhra Handloom Collective',
    location: 'Andhra Pradesh',
    description: 'A sample handloom product representing the region’s weaving traditions.',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=900',
    tag: 'Everyday handloom'
  },
  {
    id: 4,
    name: 'Traditional Clay Decor',
    category: 'Handicrafts',
    price: 450,
    artisan: 'Village Makers Collective',
    location: 'Andhra Pradesh',
    description: 'A sample decorative craft listing inspired by traditional village pottery.',
    image: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=900',
    tag: 'Handcrafted decor'
  },
  {
    id: 5,
    name: 'Artisan Woven Basket',
    category: 'Handicrafts',
    price: 380,
    artisan: 'Local Craft Collective',
    location: 'Andhra Pradesh',
    description: 'A demonstration listing for traditional woven utility crafts.',
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=900',
    tag: 'Everyday craft'
  },
  {
    id: 6,
    name: 'Handcrafted Home Accent',
    category: 'Home Decor',
    price: 550,
    artisan: 'Andhra Artisan Studio',
    location: 'Andhra Pradesh',
    description: 'A sample home accessory inspired by regional artisan design.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
    tag: 'Made with care'
  }
];

const categories = [
  { name: 'All Treasures', icon: ShoppingBag },
  { name: 'Handloom', icon: Shirt },
  { name: 'Brassware', icon: Sparkles },
  { name: 'Handicrafts', icon: Palette },
  { name: 'Home Decor', icon: Home }
];

function Marketplace() {
  const [activeCategory, setActiveCategory] = useState('All Treasures');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [savedProducts, setSavedProducts] = useState([]);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory =
        activeCategory === 'All Treasures' ||
        product.category === activeCategory;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search) ||
        product.artisan.toLowerCase().includes(search) ||
        product.location.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const toggleSaved = (id) => {
    setSavedProducts(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  };

  const openEnquiry = (product) => {
    setSelectedProduct(product);
    setShowEnquiry(true);
    setEnquirySent(false);
    setEnquiryName('');
    setEnquiryMessage('');
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    setEnquirySent(true);
  };

  const closeDetails = () => {
    setSelectedProduct(null);
    setShowEnquiry(false);
  };

  return (
    <div className="marketplace-page">

      {/* HERO */}

      <section className="marketplace-hero">
        <span className="marketplace-eyebrow">
          MADE LOCALLY · DISCOVERED BY YOU
        </span>

        <h1>
          Stories woven into <span>every creation.</span>
        </h1>

        <p>
          Discover traditional crafts, regional textiles and
          handcrafted treasures from the communities of Andhra Pradesh.
        </p>

        <div className="marketplace-hero-note">
          <Store size={17} />
          Celebrating local makers and traditional craftsmanship
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}

      <section className="marketplace-content">

        <div className="marketplace-heading">
          <div>
            <span className="marketplace-eyebrow">THE LOCAL COLLECTION</span>
            <h2>Explore local treasures</h2>
          </div>

          <span className="marketplace-count">
            {filteredProducts.length} creations
          </span>
        </div>

        <div className="marketplace-search">
          <Search size={19} />

          <input
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
            placeholder="Search crafts, products or artisan communities..."
          />

          {searchTerm && (
            <button onClick={() => setSearchTerm('')}>
              <X size={17} />
            </button>
          )}
        </div>

        <div className="marketplace-categories">
          {categories.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={activeCategory === name ? 'active' : ''}
              onClick={() => setActiveCategory(name)}
            >
              <Icon size={16} />
              {name}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}

        <div className="marketplace-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (

              <article className="treasure-card" key={product.id}>

                <div className="treasure-image-wrap">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="treasure-image"
                  />

                  <span className="treasure-tag">
                    {product.tag}
                  </span>

                  <button
                    className={
                      savedProducts.includes(product.id)
                        ? 'treasure-save saved'
                        : 'treasure-save'
                    }
                    onClick={() => toggleSaved(product.id)}
                    aria-label="Save product"
                  >
                    <Heart
                      size={18}
                      fill={
                        savedProducts.includes(product.id)
                          ? 'currentColor'
                          : 'none'
                      }
                    />
                  </button>

                </div>

                <div className="treasure-info">

                  <span className="treasure-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="treasure-artisan">
                    <Store size={13} />
                    {product.artisan}
                  </p>

                  <p className="treasure-location">
                    <MapPin size={13} />
                    {product.location}
                  </p>

                  <div className="treasure-card-bottom">

                    <strong>₹{product.price.toLocaleString('en-IN')}</strong>

                    <button
                      onClick={() => setSelectedProduct(product)}
                    >
                      View details <ArrowRight size={14} />
                    </button>

                  </div>

                </div>

              </article>

            ))
          ) : (

            <div className="marketplace-empty">
              <Search size={28} />
              <h3>No treasures found</h3>
              <p>Try another search or category.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All Treasures');
                }}
              >
                Clear filters
              </button>
            </div>

          )}

        </div>

      </section>

      {/* ARTISAN STORY BANNER */}

      <section className="artisan-banner">

        <div className="artisan-banner-icon">
          <Palette size={32} />
        </div>

        <div>
          <span className="marketplace-eyebrow">
            BEHIND EVERY CREATION
          </span>

          <h2>Discover the hands behind the art.</h2>

          <p>
            Every traditional craft carries a story of skill,
            culture and generations of knowledge.
          </p>
        </div>

      </section>

      {/* PRODUCT DETAIL MODAL */}

      {selectedProduct && !showEnquiry && (

        <div
          className="marketplace-overlay"
          onClick={closeDetails}
        >
          <div
            className="treasure-modal"
            onClick={event => event.stopPropagation()}
          >

            <button
              className="marketplace-close"
              onClick={closeDetails}
            >
              <X size={20} />
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="treasure-modal-info">

              <span className="marketplace-eyebrow">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <p className="treasure-modal-artisan">
                <Store size={15} />
                {selectedProduct.artisan}
              </p>

              <p className="treasure-modal-location">
                <MapPin size={15} />
                {selectedProduct.location}
              </p>

              <p className="treasure-modal-description">
                {selectedProduct.description}
              </p>

              <strong className="treasure-modal-price">
                ₹{selectedProduct.price.toLocaleString('en-IN')}
              </strong>

              <button
                className="artisan-enquiry-button"
                onClick={() => openEnquiry(selectedProduct)}
              >
                Enquire about this creation <ArrowRight size={16} />
              </button>

              <small className="marketplace-demo-note">
                Demonstration listing · Not currently available for purchase
              </small>

            </div>

          </div>
        </div>

      )}

      {/* ENQUIRY MODAL */}

      {showEnquiry && selectedProduct && (

        <div
          className="marketplace-overlay"
          onClick={closeDetails}
        >
          <div
            className="enquiry-modal"
            onClick={event => event.stopPropagation()}
          >

            <button
              className="marketplace-close"
              onClick={closeDetails}
            >
              <X size={20} />
            </button>

            {enquirySent ? (

              <div className="enquiry-success">
                <span><Sparkles size={28} /></span>
                <h2>Enquiry prepared!</h2>
                <p>
                  Your enquiry for {selectedProduct.name} has been
                  recorded in this demo screen.
                </p>
                <small>
                  No message was sent to an actual artisan.
                </small>

                <button onClick={closeDetails}>
                  Back to treasures
                </button>
              </div>

            ) : (

              <>
                <span className="marketplace-eyebrow">
                  CONNECT WITH LOCAL MAKERS
                </span>

                <h2>Send an enquiry</h2>

                <p className="enquiry-product-name">
                  Product: {selectedProduct.name}
                </p>

                <form onSubmit={submitEnquiry}>

                  <label htmlFor="enquiry-name">Your name</label>

                  <input
                    id="enquiry-name"
                    value={enquiryName}
                    onChange={event => setEnquiryName(event.target.value)}
                    placeholder="Enter your name"
                    required
                  />

                  <label htmlFor="enquiry-message">Your message</label>

                  <textarea
                    id="enquiry-message"
                    value={enquiryMessage}
                    onChange={event => setEnquiryMessage(event.target.value)}
                    placeholder="I'm interested in learning more about this creation..."
                    rows="4"
                    required
                  />

                  <button
                    className="artisan-enquiry-button"
                    type="submit"
                  >
                    Submit enquiry <Send size={16} />
                  </button>

                </form>

              </>

            )}

          </div>
        </div>

      )}

    </div>
  );
}

export default Marketplace;
