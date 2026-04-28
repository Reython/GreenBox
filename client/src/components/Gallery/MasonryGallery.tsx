import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

interface GalleryItem {
  id: number;
  eventType: string;
  title: string;
  guestsCount: number;
  photoUrls: string[];
  eventDate: string;
  isFeatured: boolean;
}

const EVENT_TYPES = [
  { id: 'all', label: 'Все' },
  { id: 'wedding', label: 'Свадьбы' },
  { id: 'corporate', label: 'Корпоративы' },
  { id: 'jubilee', label: 'Юбилеи' },
  { id: 'buffet', label: 'Фуршеты' },
];

const MasonryGallery = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selectedType, setSelectedType] = useState('all');
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const fetchGallery = async (type: string, pageNum: number = 1) => {
    setLoading(true);
    try {
      const response = await axios.get('/api/gallery', {
        params: { type, page: pageNum, limit: 12 },
      });
      
      if (pageNum === 1) {
        setItems(response.data.items);
      } else {
        setItems(prev => [...prev, ...response.data.items]);
      }
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery(selectedType, 1);
    setPage(1);
  }, [selectedType]);

  const handleFilterChange = (type: string) => {
    setSelectedType(type);
  };

  const handleItemClick = (item: GalleryItem) => {
    setSelectedItem(item);
    setCurrentPhotoIndex(0);
    setLightboxOpen(true);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchGallery(selectedType, nextPage);
  };

  const getEventTypeName = (type: string): string => {
    const names: Record<string, string> = {
      wedding: 'Свадьба',
      corporate: 'Корпоратив',
      jubilee: 'Юбилей',
      buffet: 'Фуршет',
      conference: 'Конференция',
      birthday: 'День рождения',
    };
    return names[type] || type;
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { year: 'numeric' });
  };

  // Lightbox navigation
  const nextPhoto = () => {
    if (selectedItem) {
      setCurrentPhotoIndex((prev) => (prev + 1) % selectedItem.photoUrls.length);
    }
  };

  const prevPhoto = () => {
    if (selectedItem) {
      setCurrentPhotoIndex((prev) => 
        prev === 0 ? selectedItem.photoUrls.length - 1 : prev - 1
      );
    }
  };

  return (
    <section id="gallery" className="py-20 bg-brown">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-cormorant italic text-champagne mb-4">
            Наши работы
          </h2>
          <p className="text-xl text-gold font-playfair">
            Каждое мероприятие — это история успеха
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {EVENT_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => handleFilterChange(type.id)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedType === type.id
                  ? 'bg-gold text-champagne'
                  : 'bg-chocolate text-champagne/70 hover:bg-gold/20'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl"
                onClick={() => handleItemClick(item)}
              >
                {/* Photo */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.photoUrls[0] || '/placeholder.jpg'}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-chocolate/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center p-4">
                    <h3 className="text-xl font-cormorant italic text-gold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-champagne text-sm mb-1">
                      {getEventTypeName(item.eventType)}
                    </p>
                    <p className="text-champagne/70 text-sm">
                      {item.guestsCount} гостей • {formatDate(item.eventDate)}
                    </p>
                    <div className="mt-3">
                      <svg
                        className="w-8 h-8 text-gold mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More Button */}
        {items.length > 0 && items.length % 12 === 0 && (
          <div className="text-center mt-12">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="px-8 py-3 bg-gold hover:bg-gold/90 text-champagne font-playfair rounded-lg transition-all disabled:opacity-50"
            >
              {loading ? 'Загрузка...' : 'Загрузить ещё'}
            </button>
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxOpen && selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-chocolate/95 z-50 flex items-center justify-center p-4"
              onClick={() => setLightboxOpen(false)}
            >
              <div className="relative max-w-5xl max-h-full">
                {/* Close Button */}
                <button
                  onClick={() => setLightboxOpen(false)}
                  className="absolute -top-12 right-0 text-gold hover:text-champagne transition-colors"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Main Photo */}
                <img
                  src={selectedItem.photoUrls[currentPhotoIndex]}
                  alt={selectedItem.title}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                  onClick={(e) => e.stopPropagation()}
                />

                {/* Caption */}
                <div className="text-center mt-4">
                  <h3 className="text-2xl font-cormorant italic text-gold">
                    {selectedItem.title}
                  </h3>
                  <p className="text-champagne mt-2">
                    {getEventTypeName(selectedItem.eventType)} • {selectedItem.guestsCount} гостей • {formatDate(selectedItem.eventDate)}
                  </p>
                  {selectedItem.photoUrls.length > 1 && (
                    <p className="text-champagne/50 text-sm mt-1">
                      Фото {currentPhotoIndex + 1} из {selectedItem.photoUrls.length}
                    </p>
                  )}
                </div>

                {/* Navigation Arrows */}
                {selectedItem.photoUrls.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prevPhoto();
                      }}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-gold/20 hover:bg-gold/40 rounded-full text-gold transition-colors"
                    >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        nextPhoto();
                      }}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-gold/20 hover:bg-gold/40 rounded-full text-gold transition-colors"
                    >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MasonryGallery;