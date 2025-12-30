import type { ReactNode } from "react";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Socket } from "socket.io-client";

import { createSocket } from "../utils/newSocket";
import type { Info } from "../Types/SocketTypes";

interface SocketContextProps {
  info: Info;
  socketConnected: boolean;
  socket: Socket | null;
  token: string;
  queryParams?: { [key: string]: string };
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
}

export const SocketContext = createContext<SocketContextProps | undefined>(
  undefined
);

interface SocketProviderProps {
  children: ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const rawQuery = window.location.search.substring(1);
  const decodedQuery = decodeURIComponent(rawQuery);
  const [info, setInfo] = useState<Info>({
    user_id: "",
    operator_id: "",
    balance: "",
  });
  const [socketConnected, setSocketConnected] = useState<boolean>(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [token, setToken] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  let queryParams: { [key: string]: string } = {};
  try {
    queryParams = JSON.parse(
      '{"' + decodedQuery.replace(/&/g, '","').replace(/=/g, '":"') + '"}',
      function (key, value) {
        return key === "" ? value : decodeURIComponent(value);
      }
    );
  } catch (e) {
    queryParams = {};
  }

  useEffect(() => {
    if (queryParams.id) {
      const socketInstance = createSocket(queryParams.id, queryParams.game_id);
      setSocket(socketInstance);
      setToken(queryParams.id);

      socketInstance.on("connect", () => {
        setSocketConnected(true);
      });

      socketInstance.on("disconnect", () => {
        setSocketConnected(false);
      });

      socketInstance.on("info", (data: Info) => {
        setInfo(data);
        setLoading(false);
      });

      return () => {
        socketInstance.disconnect();
      };
    }
  }, [queryParams.id]);

  const value: SocketContextProps = {
    info,
    socketConnected,
    socket,
    token,
    setLoading,
    loading,
    queryParams,
  };

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocketContext must be used within SocketProvider");
  }
  return context;
};
