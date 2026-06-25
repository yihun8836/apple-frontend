import React from "react";
import { Link } from "react-router-dom";
import { frontContents, getStyle } from "../Data/DataStore";
import ipad_image from "../images/home/new-ipad.jpg";
function ThirdTwoSection() {
  const mac_items = frontContents[0];
  const {
    model,
    title,
    description,
    link,
    mac_laptop,
    ipad_logo,
    ipad_decription,
  } = mac_items;
  return (
    <>
      <section className="container-fluid text-center text-dark first-two-wraper my-2 px-0">
        <div className="row g-0 p-2 gap-3  ">
          <div className=" col-md apple-tv-card  text-center shadow rounded ">
            <>
              <div className="logo-wraper ">
                <p>{model}</p>
                <h1>{title}</h1>
                <p>{description}</p>
                <Link className="learn">{link}</Link>
                <img src={mac_laptop} alt="" className="mx-auto  my-auto p-5  " />
              </div>
            </>
          </div>

          <>
            <div className=" col-md  shadow rounded ">
              <div
                className="logo-wraper text-wrapper text-center text-black mt-4 mt-md-0 pt-4"
                style={getStyle(ipad_image)}
              >
                <img src={ipad_logo} alt="" className="mx-auto pt-2" />
                <p className="mt-2">{ipad_decription}</p>
                <Link className="learn">{link}</Link>
              </div>
            </div>
          </>
        </div>
      </section>
    </>
  );
}

export default ThirdTwoSection;
