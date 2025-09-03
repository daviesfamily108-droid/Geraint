import "../styles/globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Bullseye Darts League",
  description: "Welcome to the Bullseye Darts League app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        <NavBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
