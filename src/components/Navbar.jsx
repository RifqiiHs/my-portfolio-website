import { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Volume2, VolumeX, Sun } from 'lucide-react';
import { FaCertificate, FaCode, FaEnvelope, FaHome, FaProjectDiagram, FaUser } from 'react-icons/fa';

// Daftar menu navigasi. Kita simpan dalam array agar mudah ditambah/dikurangi tanpa menulis ulang markup.
const navItems = [
  { name: 'Home', link: '#home', icon: FaHome },
  { name: 'About', link: '#about', icon: FaUser },
  { name: 'Skills', link: '#skills', icon: FaCode },
  { name: 'Certificates', link: '#certificates', icon: FaCertificate },
  { name: 'Projects', link: '#projects', icon: FaProjectDiagram },
  { name: 'Contact', link: '#contact', icon: FaEnvelope },
];

const Navbar = ({ darkMode, toggleDarkMode, isMusicPlaying, toggleMusic }) => {
  // useState menyimpan tab aktif di navbar. Saat user klik menu, activeTab-nya berubah.
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mb-4 w-[95%] max-w-4xl"
      >
        <div className="relative overflow-visible rounded-[28px] border border-white/20 bg-gradient-to-r from-red-600 to-red-800 shadow-[0_18px_40px_rgba(239,68,68,0.35)] backdrop-blur-xl">
          <div className="flex items-center justify-around gap-1 px-3 py-2">
            {navItems.map((item) => {
              // Item.icon berupa komponen React. Kita simpan dalam variable dan render ulang.
              const Icon = item.icon;
              const isActive = activeTab === item.name;

              return (
                <motion.a
                  key={item.name}
                  href={item.link}
                  onClick={() => setActiveTab(item.name)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative flex flex-1 flex-col items-center gap-1 px-2 py-1.5"
                >
                  {isActive && (
                    // motion.div ini berfungsi sebagai indikator tab aktif yang mengikuti posisi item.
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -top-2 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-white"
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  <Icon
                    className={
                      isActive
                        ? 'h-5 w-5 text-white'
                        : 'h-5 w-5 text-white/70 transition-colors group-hover:text-white'
                    }
                  />

                  <span
                    className={
                      isActive
                        ? 'text-[10px] font-medium text-white'
                        : 'text-[10px] font-medium text-white/70 transition-colors group-hover:text-white'
                    }
                  >
                    {item.name}
                  </span>
                </motion.a>
              );
            })}
          </div>

          <div className="absolute -top-5 right-3 flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleMusic}
              className={
                isMusicPlaying
                  ? 'rounded-full bg-white/90 p-2 text-red-600 shadow-lg ring-4 ring-red-500/20'
                  : 'rounded-full bg-red-500 p-2 text-white shadow-lg ring-4 ring-red-200/60'
              }
              aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
            >
              {isMusicPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className={
                darkMode
                  ? 'rounded-full bg-white/90 p-2 text-red-600 shadow-lg ring-4 ring-red-500/20'
                  : 'rounded-full bg-red-500 p-2 text-white shadow-lg ring-4 ring-red-200/60'
              }
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
