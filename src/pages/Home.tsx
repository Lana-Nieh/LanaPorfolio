import { Link } from "wouter";
import { FogParticles } from "../components/FogParticles";

export default () => {
    //主页，填满
    return <div className="flex flex-col w-full ">
        {/* 分成四个模块：首页、Selected Works大标题、works简介、联系方式 */}
        <div className="relative flex h-screen">
            
              <div className="flex w-full items-center justify-center text-white z-20">
                  <div className="flex w-fit flex-col items-end">
                      <div className="text-7xl font-semibold tracking-widest [font-family:'Sora',sans-serif]">P O R T F O L I O</div>
                      <div className="mt-6 pr-2 text-2xl font-medium tracking-wide">NIE LAN</div>
                      <div className="mt-2 pr-2 text-xl font-normal tracking-wide">Digital Media Developer</div>
                  </div>
              </div>
           
            <FogParticles />
        </div>
        <div className="flex w-full h-50 bg-[#FCFBF8] text-5xl pl-8 items-center tracking-widest [font-family:'Sora',sans-serif]">SELECTED WORKS</div>


        {/* works简介部分 ，这里先用同一种布局，等后期再更改*/}
        <div className="flex flex-col gap-y-5 pb-10">
            {/* Web Application */}
            <div id="soundmemo" className="flex felx-col w-full">
                <div className="flex flex-row justify-center px-8 py-11 w-full gap-8">
                    <Link href="/soundmemo">
                        <img className="flex w-116.5 h-79.5 object-contain cursor-pointer"
                            src="/media/photo/WebApp/Main.png"
                            alt="SoundMemo preview"
                        />
                    </Link>
                    <div className="flex flex-col w-116.5 gap-y-8">
                        <div className="justify-self-end-safe ml-auto text-[#8B8B8B]">2025</div>
                        <div className="text-3xl ml-auto">SoundMemo</div>
                        <div className="font-semibold ml-auto">Individual Developer</div>
                        <div className="text-justify ">SoundMemo is a community project focused on "Sound and Memory." Beyond just information, I see sound as a living record of time, space, and people.</div>
                    </div>
                </div>
            </div>
            
            
            {/* Game */}
            <div id="Memoria" className="flex felx-col w-full">
                <div className="flex flex-row justify-center px-8 py-11 w-full gap-8">
                    <Link href="/memoria">
                        <img className="flex w-116.5 h-79.5 object-contain "
                            src="/media/photo/Game/Main.png"
                            alt="Memoria Preview"
                        />
                    </Link>

                    <div className="flex flex-col w-116.5 gap-y-8">
                        <div className="justify-self-end-safe ml-auto text-[#8B8B8B]">2022</div>
                        <div className="text-3xl ml-auto">Memoria</div>
                        <div className="font-semibold ml-auto">Individual Developer</div>
                        <div className="text-justify ">MEMORIA is an independent Final Year Project featuring a first-person 3D immersive puzzle game focused on balancing narrative depth with interactive gameplay.
                            It was developed with C# in Unity.</div>
                    </div>
                </div>
            </div>


            {/* 3D modeling*/}
            <div id="Venzer" className="flex felx-col w-full">
                <div className="flex flex-row justify-center px-8 py-11 w-full gap-8">
                    <Link href="/venzer">
                        <img
                            className="w-116.5 h-79.5 object-contain  "
                            src="/media/photo/3DModeling/Main.png"
                            alt="Venzer Preview"
                        />
                    </Link>
                    <div className="flex flex-col w-116.5 gap-y-8">
                        <div className="justify-self-end-safe ml-auto text-[#8B8B8B]">2021</div>
                        <div className="text-3xl ml-auto">venzer</div>
                        <div className="font-semibold ml-auto">3D Modeler</div>
                        <div className="text-justify ">Venzer is a 3D Model of a fantasy medieval town.
                            Supernatural creatures like vampires and witches live here.</div>
                    </div>
                </div>
            </div>
            {/* 2D Animation*/}
            <div id="Black Bird" className="flex felx-col w-full">
                <div className="flex flex-row justify-center px-8 py-11 w-full gap-8">
                    <Link href="/blackbird">
                        <img className="w-116.5 h-79.5 object-contain"
                            src="/media/photo/2DAnimation/Main.png"
                            alt="BlackBird Preview"
                        />
                    </Link>
                    <div className="flex flex-col w-116.5 gap-y-8">
                        <div className="justify-self-end-safe ml-auto text-[#8B8B8B]">2021</div>
                        <div className="text-3xl ml-auto">Black Bird</div>
                        <div className="font-semibold ml-auto">Frame-by-frame animation Painter</div>
                        <div className="text-justify ">This is a stream-of-consciousness animation with no linear plot, composed of symbolic elements including a blackbird, a girl, a man, a butterfly, and a spider. It conveys a sense of desperation, suggesting that oppression does not always lead to resistance.</div>
                    </div>
                </div>
            </div>
            {/* Short Film*/}
            <div id="Linear" className="flex felx-col w-full">
                <div className="flex flex-row justify-center px-8 py-11 w-full gap-8">
                    <Link href="/linear">
                        <img className="w-116.5 h-79.5 object-contain  "
                            src="/media/photo/Linear/Main.JPG"
                            alt="Linear Preview"
                        />
                    </Link>
                    <div className="flex flex-col w-116.5 gap-y-8">
                        <div className="justify-self-end-safe ml-auto text-[#8B8B8B]">2021</div>
                        <div className="text-3xl ml-auto">Linear</div>
                        <div className="font-semibold ml-auto">Director/ Producer/ Photographer</div>
                        <div className="text-justify ">Distorted, looped, and redefined. This short film deconstructs the conventional timeline to explore a singular question: Is time a straight line, or a complex web of overlapping moments? Through an experimental lens, the film strips away the clock to reveal the fluid reality beneath.</div>
                    </div>
                </div>
            </div>
        </div>
        {/* Contact Me */}
        <div className="flex border-t-1 border-[#E5E5E5] h-80 w-full justify-end items-center bg-[#FCFBF8] pr-8">
            <button className="flex  h-35 w-35 bg-black text-white text-2xl rounded-full transition-transform duration-500 hover:rotate-45">
                <div className="flex flex-col items-center justify-center w-35">
                    <span>Thanks!</span>

                </div>
            </button>
        </div>




    </div>;

}


