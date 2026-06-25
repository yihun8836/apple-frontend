import React from "react";
import { frontContents } from "../Data/DataStore";
import { Link } from "react-router-dom";
function FirstSection() {
  const item = frontContents[0];
  const { title, description, link, img_url } = item;
  return (
    <>
      <section className="main-content section-one container text-dark text-center">
        
        <div className="content">
          
          <h1 className="fw-bolder ">{title}</h1>
          <p>{description}</p>
          <div className="imgwraper mx-auto ">
            <Link className="learn">{link}</Link>
            <img src={img_url} alt={title} className="mt-3 mx-auto" />
          </div>
        </div>
        
      </section>
    </>
  );
}

export default FirstSection;
