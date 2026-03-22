import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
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
        <Sidebar className="flex flex-col p-8 border-r-1 border-[#E5E5E5]">
            <SidebarHeader className="w-46.5 h-32.5 border-b-1 border-[#E5E5E5]" >
                <div className="-mx-2 -mt-2 text-[#1E1E1E] leading-none select-none">
                    <span
                        className="text-3xl font-medium"
                        style={{
                            fontFamily: "'STKaiti', 'Kaiti SC', 'Songti SC', 'STSong', serif",
                        }}
                    >
                        岚
                    </span>
                </div>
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
            <SidebarFooter className="pt-4 text-xs text-[#8B8B8B]">
                <p>nielan2000@outlook.com</p>
            </SidebarFooter>
        </Sidebar>
    )
}