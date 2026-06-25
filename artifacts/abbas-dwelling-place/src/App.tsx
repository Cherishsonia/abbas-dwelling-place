import React from "react";
import { Switch, Route } from "wouter";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { RebirthInstitutePage } from "./pages/RebirthInstitutePage";
import { DwellersDiscipleshipPage } from "./pages/DwellersDiscipleshipPage";
import { EventsPage } from "./pages/EventsPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { CommunityPage } from "./pages/CommunityPage";
import { ContactPage } from "./pages/ContactPage";
import NotFound from "./pages/not-found";

function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-foreground flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/rebirth-institute" component={RebirthInstitutePage} />
          <Route path="/dwellers-discipleship" component={DwellersDiscipleshipPage} />
          <Route path="/events" component={EventsPage} />
          <Route path="/resources" component={ResourcesPage} />
          <Route path="/community" component={CommunityPage} />
          <Route path="/contact" component={ContactPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
