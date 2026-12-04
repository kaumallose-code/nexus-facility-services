import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import QuoteBot from "./components/QuoteBot";
import WelcomeOfferPopup from "./components/WelcomeOfferPopup";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import OffersPage from "./pages/OffersPage";
import PricingPage from "./pages/PricingPage";
import AreasPage from "./pages/AreasPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import ReviewsPage from "./pages/ReviewsPage";
import WaterDamageRestorationPage from "./pages/WaterDamageRestorationPage";
import MouldRemediationPage from "./pages/MouldRemediationPage";
import StaffInspectionPage from "./pages/StaffInspectionPage";
import CleaningSubcontractingPage from "./pages/CleaningSubcontractingPage";
import CommercialCleaningMelbournePage from "./pages/CommercialCleaningMelbournePage";
import OfficeCleaningMelbournePage from "./pages/OfficeCleaningMelbournePage";
import IndustrialCleaningMelbournePage from "./pages/IndustrialCleaningMelbournePage";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/commercial-cleaning-melbourne" component={CommercialCleaningMelbournePage} />
      <Route path="/office-cleaning-melbourne" component={OfficeCleaningMelbournePage} />
      <Route path="/industrial-cleaning" component={IndustrialCleaningMelbournePage} />
      <Route path="/cleaning-subcontracting" component={CleaningSubcontractingPage} />
      <Route path="/water-damage-restoration" component={WaterDamageRestorationPage} />
      <Route path="/mould-remediation" component={MouldRemediationPage} />
      <Route path="/staff-inspections" component={StaffInspectionPage} />
      <Route path="/offers" component={OffersPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/areas" component={AreasPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/reviews" component={ReviewsPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const isStaffPortal = location === "/staff-inspections";

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          {isStaffPortal ? <StaffInspectionPage /> : <div className="flex flex-col min-h-screen"><Navigation /><main className="flex-1"><Router /></main><Footer /><QuoteBot /><WelcomeOfferPopup /></div>}
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
