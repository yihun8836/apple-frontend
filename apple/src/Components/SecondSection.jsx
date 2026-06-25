import React from "react";
import { frontContents, getStyle } from "../Data/DataStore";
import { Link } from "react-router-dom";
import iphone_image from "../images/home/iphone11-pro-bg.jpg";
function SecondSection() {
  const item = frontContents[1];
  const {  title, description, link, price } = item;
  return (
    <>
      <section
        className="second_section py-5 mt-2 text-center text-white "
        style={getStyle(iphone_image) }
      >
          
            <>
              <h1 className="text-center text-white pt-4">{title}</h1>
              <h3 className="text-center ">{description}</h3>
              <p>{price}</p>
              <Link className=" learn">
                <p className="text-center">{link}</p>
              </Link>
            </>
          
        
      </section>
    </>
  );
}

export default SecondSection;
