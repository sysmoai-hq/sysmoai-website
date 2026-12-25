import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense, useEffect, useState } from "react";
import { useSeo } from "@/hooks/useSeo";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RedirectTo } from "@/components/RedirectTo";
import { SERVICE_PAGES } from "@/data/offers";
import { RETIRED_ROUTES } from "@/data/redirects";
import { chatApi } from "@/chat/client";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

const Services = lazy(() => import("@/pages/Services"));
const ServiceDetail = lazy(() => import("@/pages/services/ServiceDetail"));
const Approach = lazy(() => import("@/pages/Approach"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const PrivacyPolicy = lazy(() => import("@/pages/legal/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/pages/legal/TermsOfService"));
const RefundPolicy = lazy(() => import("@/pages/legal/RefundPolicy"));

// The AI chat stays off, and its file is never downloaded, unless both
// variables are set when the site is built. See docs/AI-CHAT.md.
const CHAT_API = chatApi(import.meta.env.VITE_AI_CHAT_ENABLED, import.meta.env.VITE_AI_CHAT_API);
const ChatWidget = lazy(() => import("@/chat/ChatWidget"));

const queryClient = new QueryClient();

const Fallback = () => <div className="min-h-screen bg-night" aria-busy="true" />;

function SeoHead() {
  useSeo();
  return null;
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);
  return null;
}

/** Browser only: the prerendered HTML never contains the chat. */
function Chat() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!CHAT_API || !ready) return null;
  return (
    <Suspense fallback={null}>
      <ChatWidget api={CHAT_API} />
    </Suspense>
  );
}

function Router() {
  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <SeoHead />
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<Fallback />}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            {SERVICE_PAGES.map((o) => (
              <Route key={o.slug} path={`/services/${o.slug}`}>
                <ServiceDetail slug={o.slug} />
              </Route>
            ))}
            {RETIRED_ROUTES.map(([from, to]) => (
              <Route key={from} path={from}>
                <RedirectTo to={to} />
              </Route>
            ))}
            <Route path="/approach" component={Approach} />
            <Route path="/pricing" component={Pricing} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/faq" component={FAQ} />
            <Route path="/blog" component={Blog} />
            <Route path="/blog/:slug" component={BlogPost} />
            <Route path="/privacy-policy" component={PrivacyPolicy} />
            <Route path="/terms-of-service" component={TermsOfService} />
            <Route path="/refund-policy" component={RefundPolicy} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <Footer />
      <Chat />
    </div>
  );
}

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <ThemeProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")} ssrPath={ssrPath}>
              <Router />
            </WouterRouter>
            <Toaster />
          </ThemeProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
