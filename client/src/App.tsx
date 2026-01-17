import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Blueprint from "./pages/Blueprint";
import GrowthJourney from "./pages/GrowthJourney";
import About from "./pages/About";
import FundingPrograms from "./pages/FundingPrograms";
import DigitalEducationPolicy from "./pages/DigitalEducationPolicy";
import TeacherSurvey from "./pages/TeacherSurvey";
import SurveyAdmin from "./pages/SurveyAdmin";
import MyECMDJourney from "./pages/MyECMDJourney";
import { useEffect } from "react";
function Router() {
  const [location] = useLocation();

  useEffect(() => {
    const baseTitle = "UCC AI Ecosystem Blueprint - From Regulation to Creation";
    switch (location) {
      case "/":
        document.title = baseTitle;
        break;
      case "/blueprint":
        document.title = "Interactive Blueprint | " + baseTitle;
        break;
      case "/growth-journey":
        document.title = "Growth Journey | " + baseTitle;
        break;
      case "/about":
        document.title = "About Us | " + baseTitle;
        break;
      case "/funding":
        document.title = "Funding Programs | " + baseTitle;
        break;
      case "/digital-education-policy":
        document.title = "Digital Education Policy | " + baseTitle;
        break;
      case "/teacher-survey":
        document.title = "Teacher AI Survey | " + baseTitle;
        break;
      case "/survey-admin":
        document.title = "Survey Admin | " + baseTitle;
        break;
      case "/my-ecmd-journey":
        document.title = "My ECMD Journey | " + baseTitle;
        break;
      default:
        document.title = baseTitle;
    }
  }, [location]);

  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/blueprint" component={Blueprint} />
        <Route path="/growth-journey" component={GrowthJourney} />
        <Route path="/about" component={About} />
        <Route path="/funding" component={FundingPrograms} />
        <Route path="/digital-education-policy" component={DigitalEducationPolicy} />
        <Route path="/teacher-survey" component={TeacherSurvey} />
        <Route path="/survey-admin" component={SurveyAdmin} />
        <Route path="/my-ecmd-journey" component={MyECMDJourney} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
