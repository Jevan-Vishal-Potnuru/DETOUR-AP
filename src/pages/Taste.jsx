
import { useMemo, useState } from 'react';
import {
  Search, MapPin, Utensils, ArrowRight, X,
  ChefHat, Heart, Clock, Flame, Leaf
} from 'lucide-react';
import './Taste.css';

const dishes = [
  {
    id: 1,
    name: 'Pootharekulu',
    region: 'Atreyapuram, Konaseema',
    category: 'Sweets',
    description: 'A delicate traditional sweet associated with Atreyapuram, known for its paper-thin layers and sweet filling.',
    image: 'https://images.unsplash.com/photo-1605197788044-5b7b6b4c6f6a?w=900',
    tag: 'Traditional sweet',
    story: 'Discover the sweet-making heritage associated with the villages around Atreyapuram.',
    type: 'Sweet'
  },
  {
    id: 2,
    name: 'Gongura Pachadi',
    region: 'Coastal Andhra',
    category: 'Pickles',
    description: 'A well-known Andhra preparation made using gongura leaves, spices and traditional seasoning.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900',
    tag: 'Andhra classic',
    story: 'Gongura is a familiar ingredient in Andhra kitchens and features in many regional meals.',
    type: 'Vegetarian'
  },
  {
    id: 3,
    name: 'Ulavacharu',
    region: 'Krishna and Guntur regions',
    category: 'Traditional Meals',
    description: 'A rich preparation made with horse gram, traditionally enjoyed with rice and other accompaniments.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900',
    tag: 'Regional speciality',
    story: 'Explore a distinctive preparation connected with the traditional food culture of Andhra.',
    type: 'Vegetarian'
  },
  {
    id: 4,
    name: 'Ragi Sangati',
    region: 'Rayalaseema',
    category: 'Traditional Meals',
    description: 'A traditional millet-based preparation associated with Rayalaseema food culture.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900',
    tag: 'Rayalaseema favourite',
    story: 'A simple regional preparation that reflects the food traditions of the Rayalaseema region.',
    type: 'Vegetarian'
  },
  {
    id: 5,
    name: 'Royyala Iguru',
    region: 'Coastal Andhra',
    category: 'Seafood',
    description: 'A traditional Andhra-style prawn preparation known for its spicy, flavourful masala.',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=900',
    tag: 'Coastal speciality',
    story: 'Discover seafood preparations that are part of the coastal food traditions of Andhra Pradesh.',
    type: 'Seafood'
  },
  {
    id: 6,
    name: 'Bobbatlu',
    region: 'Andhra Pradesh',
    category: 'Sweets',
    description: 'A traditional sweet flatbread with a rich filling, commonly prepared during celebrations.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900',
    tag: 'Festival favourite',
    story: 'A festive preparation found in many Andhra households, with regional variations.',
    type: 'Sweet'
  },
  {
    id: 7,
    name: 'Bamboo Chicken',
    region: 'Agency areas of Alluri Sitharama Raju',
    category: 'Local Specialities',
    description: 'A regional cooking style associated with some tribal and hill communities of the Eastern Ghats.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900',
    tag: 'Hill-region speciality',
    story: 'Explore food traditions from the Eastern Ghats while respecting the communities and their cultural heritage.',
    type: 'Non-vegetarian'
  },
  {
    id: 8,
    name: 'Andhra Pulihora',
    region: 'Andhra Pradesh',
    category: 'Traditional Meals',
    description: 'A tangy rice preparation with tamarind, spices and seasoning, enjoyed across the region.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900',
    tag: 'Everyday favourite',
    story: 'A familiar preparation served at celebrations, gatherings and everyday meals.',
    type: 'Vegetarian'
  }
];

const categories = [
  'All Dishes',
  'Traditional Meals',
  'Sweets',
  'Pickles',
  'Seafood',
  'Local Specialities'
];

function Taste() {
  const [activeCategory, setActiveCategory] = useState('All Dishes');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);
  const [savedDishes, setSavedDishes] = useState([]);

  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      const matchesCategory =
        activeCategory === 'All Dishes' ||
        dish.category === activeCategory;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        dish.name.toLowerCase().includes(search) ||
        dish.region.toLowerCase().includes(search) ||
        dish.category.toLowerCase().includes(search) ||
        dish.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const toggleSaved = (id) => {
    setSavedDishes(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="taste-page">

      {/* HERO */}

      <section className="taste-hero">

        <span className="taste-eyebrow">
          A JOURNEY THROUGH ANDHRA FLAVOURS
        </span>

        <h1>
          Every flavour tells <span>a story.</span>
        </h1>

        <p>
          From traditional village kitchens to coastal specialities,
          discover the food, culture and stories behind Andhra Pradesh.
        </p>

        <div className="taste-hero-note">
          <Utensils size={17} />
          Discover the flavours beyond the familiar
        </div>

      </section>

      {/* FOOD COLLECTION */}

      <section className="taste-content">

        <div className="taste-heading">
          <div>
            <span className="taste-eyebrow">THE ANDHRA FOOD TRAIL</span>
            <h2>Explore regional flavours</h2>
          </div>

          <span className="taste-count">
            {filteredDishes.length} dishes
          </span>
        </div>

        {/* SEARCH */}

        <div className="taste-search">
          <Search size={19} />

          <input
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
            placeholder="Search dishes, regions or flavours..."
          />

          {searchTerm && (
            <button onClick={() => setSearchTerm('')}>
              <X size={17} />
            </button>
          )}
        </div>

        {/* FILTERS */}

        <div className="taste-filters">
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

        {/* DISH GRID */}

        <div className="taste-grid">

          {filteredDishes.length > 0 ? (

            filteredDishes.map(dish => (

              <article className="dish-card" key={dish.id}>

                <div className="dish-image-wrap">

                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="dish-image"
                    loading="lazy"
                  />

                  <span className="dish-tag">
                    {dish.tag}
                  </span>

                  <button
                    className={
                      savedDishes.includes(dish.id)
                        ? 'dish-save saved'
                        : 'dish-save'
                    }
                    onClick={() => toggleSaved(dish.id)}
                    aria-label="Save dish"
                  >
                    <Heart
                      size={18}
                      fill={
                        savedDishes.includes(dish.id)
                          ? 'currentColor'
                          : 'none'
                      }
                    />
                  </button>

                </div>

                <div className="dish-info">

                  <span className="dish-category">
                    {dish.category}
                  </span>

                  <h3>{dish.name}</h3>

                  <p className="dish-region">
                    <MapPin size={14} />
                    {dish.region}
                  </p>

                  <p className="dish-description">
                    {dish.description}
                  </p>

                  <button
                    className="dish-view-button"
                    onClick={() => setSelectedDish(dish)}
                  >
                    Discover the story
                    <ArrowRight size={15} />
                  </button>

                </div>

              </article>

            ))

          ) : (

            <div className="taste-empty">
              <Search size={28} />
              <h3>No dishes found</h3>
              <p>Try another search or category.</p>

              <button
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All Dishes');
                }}
              >
                Clear filters
              </button>
            </div>

          )}

        </div>

      </section>

      {/* FOOD CULTURE BANNER */}

      <section className="taste-banner">

        <div className="taste-banner-icon">
          <ChefHat size={32} />
        </div>

        <div>
          <span className="taste-eyebrow">
            MORE THAN JUST FOOD
          </span>

          <h2>Discover the culture behind every plate.</h2>

          <p>
            Food carries the memories, traditions and stories
            of the communities that prepare it.
          </p>
        </div>

      </section>

      {/* DISH DETAIL */}

      {selectedDish && (

        <div
          className="taste-overlay"
          onClick={() => setSelectedDish(null)}
        >

          <div
            className="dish-modal"
            onClick={event => event.stopPropagation()}
          >

            <button
              className="taste-close"
              onClick={() => setSelectedDish(null)}
            >
              <X size={20} />
            </button>

            <img
              src={selectedDish.image}
              alt={selectedDish.name}
            />

            <div className="dish-modal-info">

              <span className="taste-eyebrow">
                {selectedDish.category}
              </span>

              <h2>{selectedDish.name}</h2>

              <p className="dish-modal-region">
                <MapPin size={15} />
                {selectedDish.region}
              </p>

              <p className="dish-modal-description">
                {selectedDish.description}
              </p>

              <div className="dish-story-box">
                <Leaf size={19} />
                <div>
                  <strong>The story behind the flavour</strong>
                  <p>{selectedDish.story}</p>
                </div>
              </div>

              <div className="dish-modal-footer">
                <span>
                  <Utensils size={15} />
                  {selectedDish.type}
                </span>

                <button
                  onClick={() => toggleSaved(selectedDish.id)}
                >
                  <Heart
                    size={16}
                    fill={
                      savedDishes.includes(selectedDish.id)
                        ? 'currentColor'
                        : 'none'
                    }
                  />
                  {savedDishes.includes(selectedDish.id)
                    ? 'Saved'
                    : 'Save dish'}
                </button>
              </div>

              <small className="taste-demo-note">
                Sample food discovery content. Restaurant availability
                and local vendor information are not verified.
              </small>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Taste;
