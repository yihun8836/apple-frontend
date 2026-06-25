import React from "react";
import { Link } from "react-router-dom";
import { getStyle, frontContents } from "../Data/DataStore";
import watch_image from "../images/home/watch-series-5.jpg";
import card_image from "../images/home/apple-card.jpg";


function FirstTwoSection() {
  const watch_item = frontContents[3];
  const { watch_icon, watch_description, watch_link } = watch_item;

  const card_item = frontContents[4];
  const { card_description, card_link, card_icons } = card_item;
  return (
    <>
      <section className="container-fluid text-center text-dark first-two-wraper my-2 px-0">
        <div className="row g-0 p-2 gap-3  ">
          <div className=" col-md apple-tv-card  text-center shadow rounded " style={getStyle(watch_image)}>
            <>
              <div className="logo-wraper ">
                <img src={watch_icon} alt="" className="mx-auto mb-3 mt-3" />
                <h3>{watch_description}</h3>
                <Link className="learn">{watch_link}</Link>
              </div>
            </>
          </div>
          <div className=" col-md apple-tv-card  text-center shadow rounded" style={getStyle(card_image)}>
            <>
              <div className="logo-wraper ">
                <img src={card_icons} alt="" className="mx-auto  mb-3 mt-3" />
                <h3>{card_description}</h3>
                <Link className="learn">{card_link}</Link>
              </div>
            </>
          </div>
        </div>
      </section>
    </>
  );
}

export default FirstTwoSection;
