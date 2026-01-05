import React from "react";
import "./home.css";
import Header from "../ui/header.tsx/Header";
import { svgIcon } from "../../utils/svgSection";
import { icon } from "../../utils/icon";
import BetsBox from "../ui/betsBox/BetsBox";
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
          <BetsBox />
          {/* round menusection */}
          <div className="roote-section"></div>
          <div className="menu-top-main">
            <div className="menubar-section">
              <div className="menu-bar">
                <div className="btn-menu">{svgIcon.menubaricon}</div>
                <div className="bit-jo-ui"></div>
              </div>
            </div>
            {/* round history */}
            <div className="header-round-iii">
              <div className="round-history-section">
                <div className="roundData">
                  <div className="round-inside-data bg-sector-blue">
                    <div className="cstm-position-center">
                      <img src={icon.PIcon} alt="" className="pIcon" />
                    </div>
                    <div className="bg-p-round">
                      {svgIcon.boxsixbg}
                      <div className="bg-sadow-section">
                        <div className="font-value-roubnd">22</div>
                        <div className="x-vlaue-round">x</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* j */}
        </div>
        {/* footer section */}
        <div className="footer-main-section">
          <div className="footer-section">
            <div className="shadow-footer-main">
              <div className="shadow-color"></div>
            </div>
          </div>
          {/* bet place section */}
          <div className="bet-footer-main">
            <div className="footer-section-inside">
              <div className="footer-indexes">
                <div className="menu-sound-section-main">
                  <div className="menu-sound-section">
                    <div className="menu-footer">{svgIcon.menubarFooter}</div>
                    <div className="sounaBar-footer">
                      <div className="soun-bar">
                        {svgIcon.soundOff}
                        <div className="range-sound">
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.1"
                            className="input-progress-barsound"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* totalebet */}
                <div className="totale-bet-main">
                  <h5 className="totalbet-font">Total Bet</h5>
                  <div className="totalebet-data">
                    <div className="totale-bet">amount 10.00</div>
                  </div>
                </div>
                {/* place section play */}
                <div className="bet-place-main-section">
                  <div className="bet-section-inside-all">
                    <button className="undo-delete-main">
                      {svgIcon.undoIocn}
                    </button>
                    <div className="bet-amoutn-coin-main">
                      <button className="coin-amount-btn">
                        {svgIcon.zeroIndex}
                        <div className="value-section-inside">10</div>
                      </button>
                      <div className="amout-value-coin-but">
                        <span className="font-amout-soin">amount : 10.00</span>
                      </div>
                    </div>
                    <button className="Play-btn-main">
                      <div className="play-btn-img">
                        <div className="font-play-btn">Play</div>
                      </div>
                    </button>
                    {/* rightsection */}
                    <button className="undo-delete-main">x2</button>
                    <button className="undo-delete-main">
                      {svgIcon.undoIocn}
                    </button>
                  </div>
                </div>
                {/* right blance-info */}
                <div className="totale-bet-main">
                  <h5 className="totalbet-font">Total Bet</h5>
                  <div className="totalebet-data">
                    <div className="totale-bet">amount 10.00</div>
                  </div>
                </div>
              </div>
            </div>
            {/*  media footer inside totale bet and amoutn */}
            <div className="media-footer-bet-amoutn">
              <div className="footer-items-betamout">
                <div className="totalebet-media">
                  <div>
                    <div className="tot-font-medis">Total bet</div>
                    <div className="total-amout-media">amount:10.00</div>
                  </div>
                </div>
                <div className="test-footer-media"></div>
                <div className="right-media-main">
                  <div>
                    <div className="blancde-test-media">Balance</div>
                    <div className="blance-amoutn-media">amount:20.00</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* right-section-main */}
      </div>
      <div className="right-section-bg-img">
        <div className="Line-right-bg"></div>
      </div>
    </div>
  );
};

export default Home;
