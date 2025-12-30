import React from "react";
import "./home.css";
import Header from "../ui/header.tsx/Header";
import { svgIcon } from "../../utils/svgSection";
import { icon } from "../../utils/icon";
const Home = () => {
  return (
    <div className="home-main-section">
      <Header />
      <div className="left-side-main">
        <div className="line-section-left"></div>
      </div>
      <div className="bg-video-section-main">
        <div className="wrapper-central-bg-section">
          <video
            src="/video/video_poster_3d-2085bf31.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="videosection"
          />
          <div className="pointerevent-section-footer"></div>
          <div className="bet-section-main">
            <div className="makebet-text">
              <div className="font-makebet">make your bets</div>
            </div>
            <div className="bet-box-section-main">
              {/* left box main */}
              <div className="left-right-box-section">
                <div className="four-box-router">
                  <button className="btn-base"> {svgIcon.routerBox}</button>
                </div>
                {/* box1 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin left-top">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-black">
                    <div className="number-one-main">
                      <img src={icon.oneIcon} alt="" />
                    </div>
                  </div>
                </div>
                {/* box2 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin right-top">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-light-blue">
                    <div className="number-one-main">
                      <img src={icon.twoIcon} alt="" />
                    </div>
                  </div>
                </div>
                {/* box3 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin left-bottom">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-purple">
                    <div className="number-one-main">
                      <img src={icon.fiveIcon} alt="" />
                    </div>
                  </div>
                </div>
                {/* box4 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin right-bottom">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-orange">
                    <div className="number-one-main">
                      <img src={icon.sixIcon} alt="" />
                    </div>
                  </div>
                </div>
              </div>
              {/* right box main */}
              <div className="left-right-box-section">
                <div className="four-box-router">
                  <button className="btn-base"> {svgIcon.routerBox}</button>
                </div>
                {/* box5 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin left-top">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-pink">
                    <div className="number-one-main">
                      {svgIcon.boxfivebg}
                      <img src={icon.ballspin} alt="" className="ingcleanbox" />
                    </div>
                  </div>
                </div>
                {/* box6 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin right-top">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-blue ">
                    <div className="number-one-main">
                      {svgIcon.boxsixbg}
                      <img
                        src={icon.plinkospin}
                        alt=""
                        className="ingcleanbox"
                      />
                    </div>
                  </div>
                </div>
                {/* box7 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin left-bottom">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-yellow">
                    <div className="number-one-main">
                      {svgIcon.boxsevenbg}
                      <img
                        src={icon.crashrells}
                        alt=""
                        className="ingcleanbox"
                      />
                    </div>
                  </div>
                </div>
                {/* box8 */}
                <div className="onebox-section-main">
                  <div className="onebox-section-inside"></div>
                  <div className="pointer-events-coin right-bottom">
                    {svgIcon.coinBox}
                  </div>
                  <div className="box-section-bg bg-sector-green">
                    <div className="number-one-main">
                      {svgIcon.eightbg}
                      <img
                        src={icon.fortunewheels}
                        alt=""
                        className="ingcleanbox"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
