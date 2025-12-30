import { icon } from "../../../utils/icon";
import { useSocketContext } from "../../../Context/SocketContext";
import GlobalLoading from "./GlobalLoading";

const WelcomeScreenSlider = () => {
  const { loading } = useSocketContext();

  return (
    <>
      <img src={icon.bgoverlay} alt="" className="Loading-globle" />
      <GlobalLoading />;
    </>
  );
};

export default WelcomeScreenSlider;
