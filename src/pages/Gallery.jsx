import { useMemo, useState } from 'react'

const allImages = [
  {
    src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80',
    alt: 'Couple walking together',
    category: 'Moments',
  },
  {
    src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    alt: 'Sunset by the beach',
    category: 'Travel',
  },
  {
    src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
    alt: 'Heartfelt laughter',
    category: 'Smiles',
  },
  {
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    alt: 'Candlelit dinner',
    category: 'Moments',
  },
  {
    src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
    alt: 'Two hands touching',
    category: 'Smiles',
  },
  {
    src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80',
    alt: 'Road trip',
    category: 'Travel',
  },
]

const categories = ['All', 'Travel', 'Moments', 'Smiles']

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredImages = useMemo(
    () => (activeCategory === 'All' ? allImages : allImages.filter((image) => image.category === activeCategory)),
    [activeCategory],
  )

  return (
    <div className="page gallery-page">
      <header className="section-header">
        <div>
          <h1>Our Memories 📸</h1>
          <p>Browse our favorite moments and relive the adventure together.</p>
        </div>
        <div className="category-picker">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? 'category active' : 'category'}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      <div className="gallery-grid">
        {filteredImages.map((image) => (
          <button key={image.src} className="gallery-card" onClick={() => setSelectedImage(image)}>
            <img src={image.src} alt={image.alt} />
            <span>{image.category}</span>
          </button>
        ))}
      </div>

      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <p>{selectedImage.alt}</p>
            <button className="btn btn-secondary" onClick={() => setSelectedImage(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
