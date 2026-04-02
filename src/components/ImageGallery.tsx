import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Plus, Loader2, ZoomIn } from 'lucide-react';
import { cn } from '../lib/utils';

interface ImageItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

const INITIAL_IMAGES: ImageItem[] = [
  { id: '1', url: 'https://picsum.photos/seed/img1/800/600', title: 'Alpine Serenity', category: 'Nature' },
  { id: '2', url: 'https://picsum.photos/seed/img2/800/600', title: 'Urban Pulse', category: 'Architecture' },
  { id: '3', url: 'https://picsum.photos/seed/img3/800/600', title: 'Neon Dreams', category: 'Cyberpunk' },
  { id: '4', url: 'https://picsum.photos/seed/img4/800/600', title: 'Golden Hour', category: 'Nature' },
  { id: '5', url: 'https://picsum.photos/seed/img5/800/600', title: 'Minimalist Flow', category: 'Abstract' },
  { id: '6', url: 'https://picsum.photos/seed/img6/800/600', title: 'Deep Forest', category: 'Nature' },
];

export const ImageGallery = () => {
  const [images, setImages] = useState<ImageItem[]>(INITIAL_IMAGES);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [page, setPage] = useState(1);

  const loadMore = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newImages: ImageItem[] = Array.from({ length: 3 }).map((_, i) => {
      const id = `new-${page}-${i}`;
      return {
        id,
        url: `https://picsum.photos/seed/${id}/800/600`,
        title: `Enhanced Creation ${id}`,
        category: ['Nature', 'Architecture', 'Abstract', 'Portrait'][Math.floor(Math.random() * 4)]
      };
    });

    setImages(prev => [...prev, ...newImages]);
    setPage(prev => prev + 1);
    setLoading(false);
  }, [loading, page]);

  // Infinite scroll logic
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop 
        >= document.documentElement.offsetHeight - 100
      ) {
        loadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMore]);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
              className="group relative aspect-[4/3] glass-card p-0 overflow-hidden cursor-zoom-in"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1 block">
                      {image.category}
                    </span>
                    <h4 className="text-white font-display font-bold text-lg">{image.title}</h4>
                  </div>
                  <div className="w-10 h-10 glass rounded-full flex items-center justify-center text-white">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Load More Button */}
      <div className="mt-12 flex justify-center">
        <button
          onClick={loadMore}
          disabled={loading}
          className="btn-secondary flex items-center gap-2 px-8 py-4 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Load More Masterpieces
            </>
          )}
        </button>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-background/95 backdrop-blur-2xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-6 right-6 z-[110] w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            <motion.div
              layoutId={selectedImage.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full aspect-[4/3] glass rounded-3xl overflow-hidden shadow-2xl shadow-black/50"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url.replace('800/600', '1600/1200')}
                alt={selectedImage.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 block">
                      {selectedImage.category}
                    </span>
                    <h2 className="text-3xl font-display font-bold text-white">{selectedImage.title}</h2>
                    <p className="text-slate-400 mt-2 max-w-xl">
                      Enhanced using Luminal Lens Neural Engine v4.2. Recovered textures and upscaled to 4K resolution with zero artifacting.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn-primary flex items-center gap-2 py-3 px-6">
                      <Maximize2 className="w-4 h-4" />
                      View 8K
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
