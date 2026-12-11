// ALL the text on the website lives here.
// To change anything (projects, services, contact info), edit this file only.

export const profile = {
  name: "Hassan Javed Abbasi",
  shortName: "HJA",
  // The hero shows the tagline on the first line and the location on the second line.
  tagline: "Web & App Developer | WordPress Specialist | Video Editor | Graphic Designer",
  location: "Islamabad, Pakistan",
  email: "hassan.javed2003@gmail.com",
  phone: "+92 323 3282323",
  phoneLink: "+923233282323",
  about: [
    "I'm a programmer and freelance creative who turns ideas into working apps, websites, finished videos and brands.",
    "I write code in Python, C++, Java and C#, and I'm studying Computer Science, so I care about how things work behind the screen as well as how they look.",
  ],
  skills: [
    "Python",
    "C++",
    "Java",
    "C#",
    "WordPress",
    "WooCommerce",
    "Premiere Pro",
    "After Effects",
    "Photoshop",
    "Illustrator",
    "Networking",
  ],
};

// icon must be one of: "video", "design", "web", "app", "network"
export const services = [
  {
    title: "Web and app development",
    icon: "app",
    text: "Websites, web apps and mobile apps, built from planning to launch in Python, Java, C# and modern web tools.",
  },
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

// category must be one of: "Video", "Design", "Web", "App"
// art: the illustration shown on the card: "video", "brand", "web", "social", "webapp" or "app"
// image (optional): add e.g. image: "/my-project.jpg" (file in /public) to show your own screenshot instead
// NOTE: the two "Web Application" and "Mobile App" cards are placeholders. Replace the title, text and link with your real projects.
export const projects = [
  {
    title: "Web Application",
    category: "Web",
    art: "webapp",
    text: "A full web app with a database, user accounts and a dashboard that works on any screen.",
    link: "#",
  },
  {
    title: "Mobile App",
    category: "App",
    art: "app",
    text: "An Android app with a clean interface, built and tested from idea to release.",
    link: "#",
  },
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

export const categories = ["All", "Web", "App", "Video", "Design"];
