import { Switch, Route } from "wouter";
import HomePage from "./pages/Home";
import DetailPage from "./pages/WorkDetail";
import SoundMemoPage from "./pages/Details/SoundMemo";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/my-sidebar"
import MemoriaPage from "./pages/Details/Memoria";
import VenzerPage from "./pages/Details/Venzer";
import BlackBirdPage from "./pages/Details/BlackBird";
import LinearPage from "./pages/Details/Linear";

export default () =>
  <>
    <SidebarProvider>
      <AppSidebar />
      <main >
        <SidebarTrigger />
        {
      
        }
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
  </>
