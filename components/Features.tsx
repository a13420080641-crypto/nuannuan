import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles, Wind, Camera, Shirt, Layers } from 'lucide-react';

const FeatureBlock: React.FC<{
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  icon: React.ReactNode;
  reversed?: boolean;
}> = ({ title, subtitle, description, image, tags, icon, reversed = false }) => {
  return (
    <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 py-20`}>
      {/* Text Content */}
      <motion.div 
        className="flex-1 space-y-6"
        initial={{ opacity: 0, x: reversed ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-3 text-pink-500">
          <div className="p-2 bg-pink-100 rounded-lg">
            {icon}
          </div>
          <span className="text-sm font-bold tracking-widest uppercase">{subtitle}</span>
        </div>
        
        <h3 className="text-4xl md:text-5xl font-bold text-gray-800 font-serif leading-tight">
          {title}
        </h3>
        
        <p className="text-gray-600 text-lg leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-3 pt-4">
          {tags.map((tag, idx) => (
            <span key={idx} className="px-4 py-2 bg-white border border-pink-100 rounded-full text-pink-700 text-sm font-medium shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Image Content */}
      <motion.div 
        className="flex-1 w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50">
          <div className="absolute inset-0 bg-gradient-to-t from-pink-900/30 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <img 
            src={image} 
            alt={title} 
            className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700" 
          />
          {/* Decorative Elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-300 rounded-full blur-3xl opacity-20" />
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-300 rounded-full blur-3xl opacity-20" />
        </div>
      </motion.div>
    </div>
  );
};

export const Features: React.FC = () => {
  return (
    <section id="features" className="relative py-24 bg-gradient-to-b from-white via-pink-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Module 1: Exploration */}
        <FeatureBlock
          subtitle="EXPLORATION"
          title="以奇想探索，发现无限美好"
          description="在广阔的奇迹大陆上，每一次跳跃、每一次滑翔都是一次全新的发现。穿上不同的能力套装，解开隐藏在世界各地的谜题，与奇幻生物互动，感受生机勃勃的生态环境。"
          image="https://picsum.photos/800/600?random=2"
          tags={['高自由度探索', '能力套装解谜', '多样的生态环境']}
          icon={<Compass className="w-6 h-6" />}
        />

        {/* Module 2: Styling */}
        <FeatureBlock
          reversed
          subtitle="STYLING"
          title="亿万种可能，创造独一无二的你"
          description="极致的细节渲染技术，将每一块布料的纹理都真实呈现。从华丽的礼服到舒适的常服，收集并搭配成千上万种服饰。开启自由摄影模式，定格你在这个世界的最美瞬间。"
          image="https://picsum.photos/800/600?random=3"
          tags={['极致细节渲染', '丰富的服装收集', '自由摄影模式']}
          icon={<Shirt className="w-6 h-6" />}
        />
        
      </div>
      
      {/* Decorative floating icons background */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <Wind className="absolute top-20 left-[10%] w-24 h-24" />
        <Camera className="absolute bottom-40 right-[15%] w-32 h-32" />
        <Layers className="absolute top-[40%] left-[50%] w-20 h-20" />
      </div>
    </section>
  );
};