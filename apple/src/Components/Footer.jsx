import React from "react";
import { frontContents } from "../Data/DataStore";
import  footerItems  from "../Components/FooterItems";
import { Link } from "react-router-dom";

function Footer() {
  const item = frontContents[7];
  const { footer_para } = item;
  return (
    <>
      <footer className="footer bg-dark text-white mt-5 pt-3">
        <div className="container ">
          <div className="footer-wraper ">
            <p className="">{footer_para}</p>
          </div>

          <div className="footer_list_wrapper border-top border-light border-1 ">
            <div className="row">
              {footerItems.map((foots) => {
                return (
                  <div className=" col-2" key={foots.footer_name}>
                    <p>{foots.footer_name}</p>

                    <ul className="list-unstyled">
                      {foots.footer_links.map((link) => {
                        return (
                          <li className="" key={link.path}>
                            <Link
                              className="text-decoration-none text-white-50"
                              to={link.path}
                            >
                              {link.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
