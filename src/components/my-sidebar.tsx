import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarMenuItem,
    SidebarMenuButton,

} from "@/components/ui/sidebar"

const items = [
    
    {
        title: "Web Application",
        url: "/#soundmemo",

    },
    {
        title: "Game",
        url: "/#Memoria",

    },
    {
        title: "3D Modeling",
        url: "/#Venzer",

    },
    {
        title: "2D Animation",
        url: "/#Black Bird",

    },
    {
        title: "Short Film",
        url: "/#Linear",

    },
]

export function AppSidebar() {
    return (
        <Sidebar className="flex flex-col p-8 border-r-1 border-white">
            <SidebarHeader className="w-46.5 h-32.5 border-b-1 border-[#E5E5E5]" >
                <div className="flex items-start justify-start w-8 h-8 bg-gray-300 -mx-2 -mt-2"></div>
            </SidebarHeader>
            <SidebarContent className="flex py-8">
                {/* <SidebarGroup /><SidebarGroup /> */}
                {/* <div>Web Development</div>
                <div>Home</div>
                <div>Game</div>
                <div>3D Modeling</div>
                <div>2D Animation</div>
                <div>Short Film</div> */}
                {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                     
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}