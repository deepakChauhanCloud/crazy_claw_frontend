import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./welcomeScreen.css";
import { icon } from "../../../utils/icon";

const GlobalLoading = () => {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();
  const progressTimer = useRef<number | null>(null);

  useEffect(() => {
    progressTimer.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer.current!);
          return 100;
        }
        return prev + 5;
      });
    }, 1000 / 60);

    return () => clearInterval(progressTimer.current!);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        navigate("/rules");
      }, 800);
    }
  }, [progress, navigate]);

  return (
    <div className="loading-screen">
      <div className="logoloading">
        <img src={icon.bglogoimg} className="my-element" alt="" />
      </div>

      <div className="loading-bar">
        <div className="loading-bar-inner">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};

export default GlobalLoading;
