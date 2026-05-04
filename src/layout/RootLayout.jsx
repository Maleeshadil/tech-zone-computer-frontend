import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";

const RootLayout = () => {
    return (
      <div>
        <Header />
        <Outlet />
        <Footer />
        <BottomNav />
      </div>
    );       
}

export default RootLayout