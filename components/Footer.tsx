import React from 'react';
import { Button } from './Button';
import { Monitor, Gamepad2, Smartphone, Twitter, Youtube, Facebook, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="container mx-auto px-4">
        
        {/* CTA Section */}
        <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-3xl p-12 text-center mb-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-6">
              准备好开始这段旅程了吗？
            </h2>
            <Button variant="primary" className="text-xl px-12 py-4 mx-auto shadow-xl">
              立即启程，开启你的冒险
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-gray-100 pb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold font-serif mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-gradient-to-tr from-pink-400 to-blue-400 rounded-full block" />
              无限暖暖
            </h3>
            <p className="text-gray-500 max-w-md">
              叠纸游戏旗下暖暖系列第五代作品。一款多平台开放世界换装冒险游戏。
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-800 mb-4">平台支持</h4>
            <div className="flex gap-4 text-gray-400">
              <div className="flex flex-col items-center gap-1 hover:text-pink-500 transition-colors">
                <Monitor className="w-6 h-6" />
                <span className="text-xs">PC</span>
              </div>
              <div className="flex flex-col items-center gap-1 hover:text-blue-500 transition-colors">
                <Gamepad2 className="w-6 h-6" />
                <span className="text-xs">PS5</span>
              </div>
              <div className="flex flex-col items-center gap-1 hover:text-red-500 transition-colors">
                <Gamepad2 className="w-6 h-6" />
                <span className="text-xs">Switch</span>
              </div>
              <div className="flex flex-col items-center gap-1 hover:text-green-500 transition-colors">
                <Smartphone className="w-6 h-6" />
                <span className="text-xs">Mobile</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4">关注我们</h4>
            <div className="flex gap-4">
               {/* Simulating Chinese Socials with generic icons for now */}
               <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-pink-100 hover:text-pink-500 transition-colors">
                 <Twitter className="w-5 h-5" /> {/* Weibo placeholder */}
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-pink-100 hover:text-pink-500 transition-colors">
                 <Youtube className="w-5 h-5" /> {/* Bilibili placeholder */}
               </a>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-400 text-sm">
          <p>&copy; 2024 Infold Games. All Rights Reserved. | 隐私政策 | 用户协议</p>
        </div>
      </div>
    </footer>
  );
};