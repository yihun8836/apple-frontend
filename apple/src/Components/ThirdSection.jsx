import React from "react";
import { getStyle, frontContents } from "../Data/DataStore";
import { Link } from "react-router-dom";
import iphone_11 from "../images/home/iphone11-bg.jpg";

function ThirdSection() {
  const item = frontContents[2];
  const { title, price, description, link } = item;
  return (
    <>
      <section
        className="main-content third_section text-center text-dark pt-4"
        style={getStyle(iphone_11)}
      >
        <>
          <h1>{title}</h1><p>{price}</p>
          <h3>{description}</h3>
          <Link className="learn">{link}</Link>
        </>
      </section>
    </>
  );
}

export default ThirdSection;
