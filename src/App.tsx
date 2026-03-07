import { Switch, Route, Link } from "wouter";
import HomePage from "./pages/Home";
import DetailPage from "./pages/WorkDetail";
import { Button } from "@/components/ui/button"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/my-sidebar"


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
        </Switch>
      </main>
    </SidebarProvider>
  </>
