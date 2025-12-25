import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import PrinterIssues from "./components/PrinterIssues";
import DriverGuide from "./components/DriverGuide";
import Troubleshooting from "./components/Troubleshooting";
import CTASection from "./components/CTASection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";

import Terms from "./pages/Terms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Disclaimer from "./pages/Disclaimer";
import RefundPolicy from "./pages/RefundPolicy";
import Contact from "./pages/Contact";
import HP from "./HP/HPPrinter";
import Canon from "./Canon/CanonPrinter";
import EPSON from "./EPSON/EPSONPrinter";
import Brother from "./Brother/BrotherPrinter";
import HPInstallation from "./HP/HPInstallation";
import HPError from "./HP/HPError";
import EPSONInstallation from "./EPSON/EPSONInstallation";
import EPSONError from "./EPSON/EPSONError";
import CanonInstallation from "./Canon/CanonInstallation";
import CanonError from "./Canon/CanonError";
import BrotherInstallation from "./Brother/BrotherInstallation";
import BrotherError from "./Brother/BrotherError";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Hero />
              <PrinterIssues />
              <DriverGuide />
              <Troubleshooting />
              <CTASection />
              <FAQSection />
              <Footer />
            </>
          }
        />

        <Route
  path="/terms"
  element={
    <>
      <Header />
      <Terms />
      <Footer />
    </>
  }
/>
<Route
  path="/privacy-policy"
  element={<><Header /><PrivacyPolicy /><Footer /></>}
/>

<Route
  path="/disclaimer"
  element={<><Header /><Disclaimer /><Footer /></>}
/>

<Route
  path="/refund-policy"
  element={<><Header /><RefundPolicy /><Footer /></>}
/>
<Route path="/contact" element={<><Header/><Contact /><Footer/></>} />
<Route path="/HP" element={<><Header/><HP /><Footer/></>} />
<Route path="/Canon" element={<><Header/><Canon /><Footer/></>} />
<Route path="/EPSON" element={<><Header/><EPSON /><Footer/></>} />
<Route path="/Brother" element={<><Header/><Brother /><Footer/></>} />

<Route path="/hp-installation" element={<><Header/><HPInstallation /><Footer/></>} />
<Route path="/hp-error" element={<><Header/><HPError /><Footer/></>} />
<Route path="/Canon-installation" element={<><Header/><CanonInstallation /><Footer/></>} />
<Route path="/Canon-error" element={<><Header/><CanonError /><Footer/></>} />
<Route path="/Brother-installation" element={<><Header/><BrotherInstallation /><Footer/></>} />
<Route path="/Brother-error" element={<><Header/><BrotherError /><Footer/></>} />
<Route path="/EPSON-installation" element={<><Header/><EPSONInstallation /><Footer/></>} />
<Route path="/EPSON-error" element={<><Header/><EPSONError /><Footer/></>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

