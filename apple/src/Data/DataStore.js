import mac_image from "../images/home/macbook-pro.jpg";
import watch_icon from "../images/icons/watch-series5-logo.png";
import card_icon from "../images/icons/apple-card-logo.png";
import apple_tv_logo from "../images/icons/apple-tv-logo.png";
import servant_img from "../images/icons/servant-logo.png";
import airpod_img from "../images/home/air-pods.jpg";
import mac_book from "../images/home/macbookair-new-sm.jpg";
import ipad_logo from "../images/icons/new-ipad-logo.png";

const navItems = [
  { name: "iPhone", path: "/category/iphones" },
  { name: "Mac", path: "/category/mac" },
  { name: "Watch", path: "/category/watch" },
  { name: "AirPods", path: "/category/airpods" },
  { name: "iPad", path: "/category/ipad" },
  { name: "TV & Home", path: "/category/tv-home" },
  { name: "Music", path: "/category/music" },
  { name: "Accessories", path: "/category/accessories" },
  { name: "Software", path: "/category/software" },
  { name: "Business", path: "/category/business" },
  { name: "Education", path: "/category/education" },
  { name: "Support", path: "/category/support" },

  // Footer Shoping and Learn Links
];

const frontContents = [
  {
    id: 0,
    model: "16-inch MacBook Model",
    title: "MacBook Pro",
    description: "The best for the brightest.",
    ipad_decription: "The new iPad Pro. It’s a monster.",
    link: "Learn More > Buy",
    img_url: mac_image,
    mac_laptop: mac_book,
    ipad_logo: ipad_logo,
  },
  {
    id: 1,
    title: "iPhone 11 Pro",
    description: "Pro cameras. Pro display. Pro performance.",
    price: "From $24.95/mo. or $599 with trade‑in1",
    link: "Learn More > Buy",
  },
  {
    id: 2,
    title: "iPhone 11 ",
    description: "Pro cameras. Pro display. Pro performance.",
    price: "From $24.95/mo. or $599 with trade‑in1",
    link: "Learn More > Buy",
  },
  {
    id: 3,
    watch_icon: watch_icon,
    watch_description: "The ultimate device for a healthy life.",
    watch_price: "From $24.95/mo. or $599 with trade‑in1",
    watch_link: "Learn More > Buy",
  },
  {
    id: 4,
    card_icons: card_icon,
    card_title: "Apple Card",
    card_description: "Get 3% Daily Cash back with every purchase.",
    card_link: "Learn More > Buy",
  },
  {
    id: 5,
    apple_tv_logo: apple_tv_logo,
    servant_img: servant_img,
    apple_tv_link: "Watch the Trailer",
  },
  {
    id: 6,
    airpod_title: "AirPods Pro",
    airpod_description: "Active Noise Cancellation for immersive sound.",
    airpod_link: "Learn More > Buy",
    airpod_img: airpod_img,
  },
  {
    id: 7,
    footer_para: `1. Trade In: Trade‑in values vary. iPhone 11 and iPhone 11 Pro promotional pricing is after trade‑in of iPhone 8 Plus and iPhone X in good condition. Additional trade‑in values require purchase of a new iPhone, subject to availability and limits. Must be at least 18. Apple or its trade-in partners reserve the right to refuse or limit any Trade In transaction for any reason. In‑store trade‑in requires presentation of a valid, government-issued photo ID (local law may require saving this information). Sales tax may be assessed on full value of new iPhone. Additional terms from Apple or Apple’s trade-in partners may apply. Monthly pricing: Available to qualified customers and requires 0% APR, 24‑month installment loan with Citizens One, and iPhone activation with AT&T, Sprint, T‑Mobile, or Verizon.`,
  },
];

const getStyle = (bg_img) => ({
  backgroundImage: `url(${bg_img})`,
  backgroundSize: "cover",
  height: "500px",
  objectFit: "fit",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
});

export { navItems, getStyle, frontContents };
