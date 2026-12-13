// src/components/AnimatedTabs.tsx
import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useTheme } from "@/context/ThemeContext";
import InstagramTab from './InstagramTab';
import TwitterTab from './TwitterTab';
import ThreadsTab from './ThreadsTab';
import LinkedInTab from './LinkedInTab';
import DiscordTab from './DiscordTab';
import FacebookTab from './FacebookTab';
import EmailTab from './EmailTab';
import styles from "@/app/connect/styles/AnimatedTabs.module.css";
import {
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaDiscord,
  FaFacebook,
  FaEnvelope
} from "react-icons/fa";
import { SiThreads } from "react-icons/si";


const AnimatedTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("instagram");
  const { theme, mounted } = useTheme();
  const isDarkMode = theme === 'dark';

  // Proteksi layout saat mount
  if (!mounted) return null; // Mencegah kedipan layout saat loading awal

  // 4. Tab configuration with all components
  const tabs = [
    { id: "instagram", 
      label: "Instagram", 
      icon: <FaInstagram />, 
      content: <InstagramTab isDarkMode={isDarkMode} isActive={activeTab === "instagram"} /> 
    },
    { id: "twitter", 
      label: "Twitter (X)", 
      icon: <FaTwitter />, 
      content: <TwitterTab isDarkMode={isDarkMode} isActive={activeTab === "twitter"} /> 
    },
    { id: "threads", 
      label: "Threads", 
      icon: <SiThreads />, 
      content: <ThreadsTab isActive={activeTab === "threads"} /> 
    },
    { id: "linkedin", 
      label: "LinkedIn", 
      icon: <FaLinkedin />, 
      content: <LinkedInTab isDarkMode={isDarkMode} isActive={activeTab === "linkedin"} /> 
    },
    { id: "discord", 
      label: "Discord", 
      icon: <FaDiscord />, 
      content: <DiscordTab isDarkMode={isDarkMode} isActive={activeTab === "discord"} /> 
    },
    { id: "facebook", 
      label: "Facebook", 
      icon: <FaFacebook />, 
      content: <FacebookTab isDarkMode={isDarkMode} isActive={activeTab === "facebook"} /> 
    },
    { id: "email", 
      label: "Email",
      icon: <FaEnvelope />, 
      content: <EmailTab isDarkMode={isDarkMode} isActive={activeTab === "email"} /> 
    },
  ];

  return (
    <div className={styles.container}>
      {/* Tab Navigation Buttons */}
      <div
        className={styles.tabList}
        data-theme={isDarkMode ? "dark" : "light"}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={styles.tabButton}
            data-active={activeTab === tab.id}
          >
            {activeTab === tab.id && (
              <m.div
                layoutId="active-tab-pill"
                className={styles.activeBackground}
                transition={{ type: "spring", duration: 0.6 }}
              />
            )}
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', position: 'relative', zIndex: 2 }}>
              {tab.icon} {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Main Content Container */}
      <div className={styles.contentContainer} data-theme={isDarkMode ? "dark" : "light"}>
        {/* Theme Toggle Button */}
        <ThemeToggle className={styles.themeToggleBtn} />

        {/* Animated Tab Content */}
        <AnimatePresence mode="wait">
          {tabs.map((tab) => (
            activeTab === tab.id ? (
              <m.div
                key={tab.id}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.3 }}
                className={styles.contentWrapper}
              >
                {tab.content}
              </m.div>
            ) : null
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AnimatedTabs;