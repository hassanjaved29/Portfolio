// ALL the text on the website lives here.
// To change anything (projects, services, contact info), edit this file only.

export const profile = {
  name: "Hassan Javed Abbasi",
  shortName: "HJA",
  tagline: "Video editor, graphic designer and WordPress developer.",
  location: "Islamabad, Pakistan",
  email: "hassan.javed2003@gmail.com",
  phone: "+92 323 3282323",
  phoneLink: "+923233282323",
  about: [
    "I'm a freelancer who turns rough ideas into finished videos, brands and websites.",
    "I'm also a Computer Science student, so I care about how things work behind the screen as well as how they look.",
  ],
  skills: [
    "Premiere Pro",
    "After Effects",
    "Photoshop",
    "Illustrator",
    "WordPress",
    "WooCommerce",
    "Networking",
  ],
};

export const services = [
  {
    title: "Video editing",
    icon: "video",
    text: "Cuts, transitions, color grading and motion graphics in Premiere Pro and After Effects.",
  },
  {
    title: "Graphic design",
    icon: "design",
    text: "Logos, social media posts and branding material made in Photoshop and Illustrator.",
  },
  {
    title: "WordPress development",
    icon: "web",
    text: "Business websites with custom themes, plugins and online shops that work on phones.",
  },
  {
    title: "Computer networking",
    icon: "network",
    text: "Network setup, configuration and troubleshooting for homes and small offices.",
  },
];

// category must be one of: "Video", "Design", "Web"
// art: the illustration shown on the card: "video", "brand", "web" or "social"
// image (optional): add e.g. image: "/my-project.jpg" (file in /public) to show your own screenshot instead
export const projects = [
  {
    title: "Video Editing Showcase",
    category: "Video",
    art: "video",
    text: "Professional edits with transitions, color grading and motion graphics.",
    link: "#",
  },
  {
    title: "Brand Identity Design",
    category: "Design",
    art: "brand",
    text: "A full branding package: logo, color system and brand guidelines.",
    link: "#",
  },
  {
    title: "WordPress Business Site",
    category: "Web",
    art: "web",
    text: "Custom WordPress theme with WooCommerce and a responsive layout.",
    link: "#",
  },
  {
    title: "Social Media Campaign",
    category: "Design",
    art: "social",
    text: "Graphics and video content for a campaign across several platforms.",
    link: "#",
  },
];

export const categories = ["All", "Video", "Design", "Web"];
