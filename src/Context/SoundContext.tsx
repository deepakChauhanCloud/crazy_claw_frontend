import React, { createContext, useState, useEffect, useContext } from "react";
import type { ReactNode } from "react";
import { pauseBgMusic, pauseSound, playSound } from "../utils/gameSettings";
import type { NetworkInformation } from "../utils/helper";

interface SoundContextType {
  music: boolean;
  sound: boolean;
  setMusic: React.Dispatch<React.SetStateAction<boolean>>;
  setSound: React.Dispatch<React.SetStateAction<boolean>>;
  setClientSeed: React.Dispatch<React.SetStateAction<string>>;
  clientSeed: string;
  isSlowNetwork: boolean;
  setIsSlowNetwork: React.Dispatch<React.SetStateAction<boolean>>;
}

export const SoundContext = createContext<SoundContextType | undefined>(
  undefined
);

interface SoundProviderProps {
  children: ReactNode;
}

export const SoundProvider: React.FC<SoundProviderProps> = ({ children }) => {
  const [music, setMusic] = useState<boolean>(() => {
    const stored = localStorage.getItem("music");
    return stored !== null ? JSON.parse(stored) : true;
  });
  const [sound, setSound] = useState<boolean>(() => {
    const stored = localStorage.getItem("sound");
    return stored !== null ? JSON.parse(stored) : true;
  });
  const [clientSeed, setClientSeed] = useState("");

  const [isSlowNetwork, setIsSlowNetwork] = useState<boolean>(false);
  useEffect(() => {
    if (sound) {
      playSound();
    } else {
      pauseSound();
    }
  }, [sound]);

  useEffect(() => {
    localStorage.setItem("music", JSON.stringify(music));
    localStorage.setItem("sound", JSON.stringify(sound));
  }, [music, sound]);

  // 🆕 Tab switch / minimize par sound & music off
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setSound(false);
        setMusic(false);
        pauseBgMusic();
      }
    };

    const handleBlur = () => {
      setSound(false);
      setMusic(false);
      pauseBgMusic();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);
  const checkNetworkSpeed = (): void => {
    const connection = (navigator as any).connection as
      | NetworkInformation
      | undefined;

    if (connection) {
      const { effectiveType, downlink, rtt } = connection;
      const isReallySlowNetwork =
        effectiveType === "2g" ||
        (downlink !== undefined && downlink < 0.3) ||
        (rtt !== undefined && rtt > 300);

      setIsSlowNetwork(isReallySlowNetwork);

      // Check if addEventListener exists before calling it
      connection.addEventListener?.("change", checkNetworkSpeed);
    }
  };

  useEffect(() => {
    checkNetworkSpeed();
    return () => {
      const connection = (navigator as any).connection as
        | NetworkInformation
        | undefined;
      // Check if removeEventListener exists before calling it
      connection?.removeEventListener?.("change", checkNetworkSpeed);
    };
  }, []);
  return (
    <SoundContext.Provider
      value={{
        music,
        sound,
        setMusic,
        isSlowNetwork,
        setIsSlowNetwork,
        setSound,
        setClientSeed,
        clientSeed,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSoundContext = (): SoundContextType => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSoundContext must be used within a SoundProvider");
  }
  return context;
};
