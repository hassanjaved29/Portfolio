import "@fontsource-variable/syne";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata = {
  title: "Hassan Javed Abbasi | Video Editor, Designer, WordPress Developer",
  description:
    "Freelance video editor, graphic designer and WordPress developer based in Islamabad, Pakistan.",
  metadataBase: new URL("https://hassanjaved.me"),
  openGraph: {
    title: "Hassan Javed Abbasi",
    description: "Video editing, graphic design and WordPress development.",
    url: "https://hassanjaved.me",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
