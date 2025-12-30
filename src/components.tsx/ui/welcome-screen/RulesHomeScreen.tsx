import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RulesHome.css";
import { icon } from "../../../utils/icon";
import { svgIcon } from "../../../utils/svgSection";

const slides = [
  {
    title: "How to Play",
    text: "Place your bets on the Crazy Crazy Claw layout that displays eight available betting positions corresponding to the balls in Claw Machine.",
    img: icon.welecomerulesIcon,
  },
  {
    title: "Winning Rules",
    text: "If the claw grabs the ball you selected, you win according to the payout table.",
    img: icon.selcomeBouns,
  },
  {
    title: "Bonus Round",
    text: "Special balls trigger bonus rounds with higher rewards and multipliers.",
    img: icon.screnFrouBound,
  },
];

const RulesHomeScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("right");
  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();
  console.log(isChecked);

  const nextSlide = () => {
    if (activeIndex < slides.length - 1) {
      setDirection("right");
      setActiveIndex(activeIndex + 1);
    }
  };

  const prevSlide = () => {
    if (activeIndex > 0) {
      setDirection("left");
      setActiveIndex(activeIndex - 1);
    }
  };

  const goToSlide = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? "right" : "left");
    setActiveIndex(index);
  };

  /* ✅ CONTINUE HANDLER (ONLY ADDITION) */
  const handleContinue = () => {
    if (isChecked) {
      localStorage.setItem("rulesAccepted", "true");
    }
    navigate("/home");
  };

  return (
    <>
      <img src={icon.bgoverlay} alt="" className="Loading-globle" />
      <div className="carazy-rules-main">
        <div className="wrap-rules">
          <section className="crazy-rules-inside">
            <div className="swiper-rules">
              {/* LEFT ARROW */}
              {activeIndex > 0 && (
                <div className="left-slide-ruled" onClick={prevSlide}>
                  <div className="left-slide-icon">{svgIcon.leftRulesIcon}</div>
                </div>
              )}

              {/* SLIDE */}
              <div className="swiper-wrapper-rules">
                <div
                  key={activeIndex}
                  className={`swiper-slide slide-${direction}`}
                >
                  <div className="rules-aniamtion-section">
                    <img src={slides[activeIndex].img} alt="" />
                  </div>

                  <div className="rules-section-text">
                    <h4>{slides[activeIndex].title}</h4>
                    <p className="test-rules">{slides[activeIndex].text}</p>
                  </div>
                </div>
              </div>

              {/* RIGHT ARROW */}
              {activeIndex < slides.length - 1 && (
                <div className="right_cionruled" onClick={nextSlide}>
                  <div className="left-slide-icon">
                    {svgIcon.RightRulesIcon}
                  </div>
                </div>
              )}

              {/* PAGINATION */}
              <div className="swiper-pagination">
                {slides.map((_, index) => (
                  <span
                    key={index}
                    className={`swiper-pagination-bullet ${
                      index === activeIndex
                        ? "swiper-pagination-bullet-active"
                        : ""
                    }`}
                    onClick={() => goToSlide(index)}
                  >
                    <span></span>
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* FOOTER – SAME STRUCTURE */}
        <div className="rules-footer-main">
          <button className="conti-rules-btn" onClick={handleContinue}>
            CONTINUE
          </button>

          <div className="donot-showing-page">
            {/* <div
              className={`checkbox-rules ${isChecked ? "active" : ""}`}
              onClick={() => setIsChecked(!isChecked)}
            >
              <input
                type="checkbox"
                className="input-rule-check"
                checked={isChecked}
                readOnly
              />

              {isChecked && <img src={icon.checkIcon} alt="checked" />}
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default RulesHomeScreen;
