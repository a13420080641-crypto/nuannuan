import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const screenshots = [
  "https://picsum.photos/600/400?random=4",
  "https://picsum.photos/600/800?random=5",
  "https://picsum.photos/600/400?random=6",
  "https://picsum.photos/600/600?random=7",
  "https://picsum.photos/600/400?random=8",
  "https://picsum.photos/600/500?random=9",
];

export const Media: React.FC = () => {
  return (
    <section id="media" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-pink-500 font-bold tracking-widest uppercase">MEDIA CENTER</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-2">最新预告与图集</h2>
        </motion.div>

        {/* Main Video Area */}
        <motion.div 
          className="relative w-full aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl mb-16 group cursor-pointer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
            <img 
              src="https://picsum.photos/1920/1080?random=10" 
              alt="Latest Trailer" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform duration-300">
                <Play className="w-8 h-8 text-white fill-current ml-1" />
              </div>
            </div>
            <div className="absolute bottom-8 left-8 z-20 text-white">
              <h3 className="text-2xl font-bold shadow-black drop-shadow-md">无限暖暖：最新PV预告</h3>
              <p className="text-white/80">点击播放</p>
            </div>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px]">
          {screenshots.map((src, index) => (
            <motion.div
              key={index}
              className={`relative rounded-xl overflow-hidden cursor-zoom-in group ${index % 2 === 1 ? 'row-span-2' : 'row-span-1'}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-end p-4">
                <span className="text-white font-medium">游戏实机截图 #{index + 1}</span>
              </div>
              <img 
                src={src} 
                alt={`Screenshot ${index}`} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};