import React from "react";
import { Link } from "react-router-dom";
import { getStyle, frontContents } from "../Data/DataStore";
import apple_tv_bg from "../images/home/apple-tv-background.jpg";
function SecondTwoWrapper() {
  const tv_items = frontContents[5];
  const { apple_tv_logo, servant_img, apple_tv_link } = tv_items;
  const airpod_item = frontContents[6];
  const { airpod_title, airpod_description, airpod_img, airpod_link } =
    airpod_item;
  return (
    <>
      <section className="container-fluid text-center text-dark first-two-wraper my-2 px-0">
        <div className="row g-0 p-2 gap-3  ">
          <div
            className=" col-md apple-tv-card  text-center shadow rounded "
            style={getStyle(apple_tv_bg)}
          >
            <>
              <div className="logo-wraper  mx-auto my-auto">
                <img
                  src={apple_tv_logo}
                  alt=""
                  className="mx-auto   "
                />
                <div className="servant mx-auto p-5 m-5">
                <img
                  src={servant_img}
                  alt=""
                  className="mx-auto  my-auto pt-5 mt-5 mb-5"
                />
                </div>
                <Link className="learn ">{apple_tv_link}</Link>
              </div>
            </>
          </div>

          <>
            <div className=" col-md  shadow rounded bg-black"
            >
              <div className="logo-wraper text-wrapper text-center text-white mt-4 mt-md-0">
                <h1>{airpod_title}</h1>
                <p>{airpod_description}</p>
                <Link className="learn">{airpod_link}</Link>
                <img src={airpod_img} alt="" className="mx-auto  " />
              </div>
            </div>
          </>
        </div>
      </section>
    </>
  );
}

export default SecondTwoWrapper;
