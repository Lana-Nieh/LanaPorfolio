import { useEffect, useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import HomePage from "./pages/Home";
import DetailPage from "./pages/WorkDetail";
import SoundMemoPage from "./pages/Details/SoundMemo";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/my-sidebar"
import MemoriaPage from "./pages/Details/Memoria";
import VenzerPage from "./pages/Details/Venzer";
import BlackBirdPage from "./pages/Details/BlackBird";
import LinearPage from "./pages/Details/Linear";
import { useIsMobile } from "./hooks/use-mobile";

export default function App() {
  const [location] = useLocation();
  const isMobile = useIsMobile();
  const isHomePage = location === "/" || location.startsWith("/#");
  const [detailSidebarOpen, setDetailSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isHomePage) {
      setDetailSidebarOpen(false);
    }
  }, [isHomePage, location]);

  return (
    <SidebarProvider
      open={isHomePage ? true : isMobile ? detailSidebarOpen : false}
      onOpenChange={(open) => {
        if (!isHomePage && isMobile) setDetailSidebarOpen(open);
      }}
    >
      <AppSidebar />
      <main className="flex-1">
        {!isHomePage && isMobile && <SidebarTrigger />}
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/d" component={DetailPage} />
          <Route path="/soundmemo" component={SoundMemoPage} />
          <Route path="/memoria" component={MemoriaPage} />
          <Route path="/venzer" component={VenzerPage} />
          <Route path="/blackbird" component={BlackBirdPage} />
          <Route path="/linear" component={LinearPage} />
        </Switch>
      </main>
    </SidebarProvider>
  );
}
