import Navbar from "../components/landing/Navbar.jsx";
import Hero from "../components/landing/Hero.jsx";
import Features from "../components/landing/Features.jsx";
import Footer from "../components/landing/Footer.jsx";


function Landingpage() {
    return (
        <div className="min-h-screen bg-[#080D1A] text-white">
            <Navbar />
            <Hero />
            <Features />
            <Footer />
        </div>
    );
}

export default Landingpage;   