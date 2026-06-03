import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollManager from "../components/ScrollManager";

const RootLayout = () => {
    return (
      <div>
        <ScrollManager />
        <WhatsAppButton />
        <Header />
        <Outlet />
        <Footer />
        <BottomNav />
      </div>
    );       
}

export default RootLayout