import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Services />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}