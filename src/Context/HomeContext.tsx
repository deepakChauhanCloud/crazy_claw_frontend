import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type HomeContextType = {
  openBetModal: boolean;
  setOpenBetModal: React.Dispatch<React.SetStateAction<boolean>>;
};

const HomeContext = createContext<HomeContextType | undefined>(undefined);

interface HomeProviderProps {
  children: ReactNode;
}

export const HomeProvider = ({ children }: HomeProviderProps) => {
  const [openBetModal, setOpenBetModal] = useState(false);

  const value = {
    openBetModal,
    setOpenBetModal,
  };

  return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>;
};

export const useHomeContext = () => {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error("useHomeContext must be used within HomeProvider");
  }
  return context;
};
