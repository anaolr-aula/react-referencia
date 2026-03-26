import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="layout-container">
      <Navbar />
      <main className="layout-main">{children}</main>
      <Footer />
    </div>
  );
}