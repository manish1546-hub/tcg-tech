import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import About from "@/pages/about";
import Portfolio from "@/pages/portfolio";
import Contact from "@/pages/contact";
import Careers from "@/pages/careers";
import JobApplication from "@/pages/job-application";
import Terms from "@/pages/terms";
import AdminDashboard from "@/pages/admin";

import { 
  WebDevelopment, 
  AppDevelopment, 
  ECommerce, 
  SystemSoftware, 
  SEODigitalMarketing, 
  AIChatbotDevelopment 
} from "@/pages/services";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      
      <Route path="/services/web-development" component={WebDevelopment} />
      <Route path="/services/app-development" component={AppDevelopment} />
      <Route path="/services/ecommerce" component={ECommerce} />
      <Route path="/services/system-software" component={SystemSoftware} />
      <Route path="/services/seo-digital-marketing" component={SEODigitalMarketing} />
      <Route path="/services/ai-chatbot-development" component={AIChatbotDevelopment} />
      
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/contact" component={Contact} />
      
      <Route path="/careers" component={Careers} />
      <Route path="/careers/apply" component={JobApplication} />
      <Route path="/terms" component={Terms} />
      <Route path="/admin" component={AdminDashboard} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
