import type React from "react";
import './style.css'
import Header from "../../components/Header";
import Footer from "../../components/Footer";

type LayoutProps = {
  children?: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) =>{


  return (
    <div className="page">
      <Header />
      <main className="main">
        {children}
      </main>
      <Footer />
    </div>
  );
};


export default Layout;