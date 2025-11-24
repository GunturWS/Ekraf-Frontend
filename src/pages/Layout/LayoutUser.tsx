// LayoutUser.tsx
import { Header } from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { Outlet } from "react-router-dom";

export const LayoutUser: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet /> {/* <-- Outlet akan render route children */}
      </main>
      <Footer />
    </>
  );
};
