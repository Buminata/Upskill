import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import UpSkill from "../../assets/image.png";
// import "./BanterLoader.css";
import "../../App.css";

function Loader() {
  const [loader, setLoader] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => {
      setLoader(false);
      navigate("/home");
    }, 3000);
  });
  return (
    <div>
      {loader && (
        <>
          <div className="banter-loader">
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
            <div className="banter-loader__box"></div>
          </div>

          <div className="upskill-footer cursor-default flex flex-col items-center gap-1">
            <div className="w-8 overflow-hidden rounded-full">
              <img className="" src="./hamid-karimi.png" alt="UpSkill" />
            </div>
            <div>UPSKILL WEB</div>
          </div>

        </>
      )}
    </div>
  );
}

export default Loader;
