import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export const Lore: React.FC = () => {
  return (
    <section id="lore" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0f0c29] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]" />
        
        {/* Animated Stars */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 3,
              height: Math.random() * 3,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
          />
        ))}
        
        {/* Magical Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Sparkles className="w-12 h-12 text-yellow-300 mx-auto mb-6" />
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-pink-200 mb-8">
            奇迹大陆：奇想力驱动的世界
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6 text-lg md:text-xl text-blue-100/90 font-light leading-loose">
            <p>
              这是一个蕴藏着无限可能的世界。在这里，<span className="text-yellow-300 font-medium">奇想力</span>是驱动一切的源泉。
            </p>
            <p>
              作为一名注定不凡的<span className="text-pink-300 font-medium">搭配师</span>，你将与可爱的伙伴<span className="text-yellow-300 font-medium">大喵</span>一起，踏上寻找传说套装的旅程。
            </p>
            <p>
              穿过静谧的森林，飞越云端的城市，探索深海的遗迹。在这个世界里，服装不仅仅是装饰，更是能够改变现实、赋予你神奇力量的媒介。
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: "奇想力", desc: "世界运行的本源能量" },
              { title: "搭配师", desc: "引导奇想力的冒险者" },
              { title: "大喵", desc: "毒舌又忠诚的向导" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                className="p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
                whileHover={{ y: -5 }}
              >
                <h3 className="text-xl font-bold text-yellow-200 mb-2">{item.title}</h3>
                <p className="text-blue-200/70 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};