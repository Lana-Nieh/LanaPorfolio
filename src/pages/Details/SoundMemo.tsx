import { useLocation } from "wouter";

export default function SoundMemo() {
    const [, setLocation] = useLocation();

    const handleBack = (e: React.MouseEvent) => {
        e.preventDefault();
        if (window.history.length > 1) {
            window.history.back();
        } else {
            setLocation("/");
        }
    };

    return (
        <div className="flex  flex-col ">
            <button onClick={handleBack} className="fixed top-6 right-8 z-50 text-sm underline underline-offset-4 cursor-pointer bg-transparent border-none">
                Back
            </button>
            <div className="flex flex-col gap-20 justify-center my-30">
                <div className="flex flex-row justify-center w-200 block mx-auto">
                    <img src="/media/photo/WebApp/Main.png" alt="SoundMemoMBP" />
                </div>
                <div className="flex flex-row justify-center w-200 block mx-auto ">
                    <img src="/media/photo/WebApp/Main- On click.png" alt="SoundMemoOnClick" />
                </div>
                <div className="flex flex-row justify-center block mx-auto">
                    <img src="/media/photo/WebApp/Play.png" alt="SoundMemoMBP" />
                </div>
                <div className="flex flex-row justify-center w-200 block mx-auto">
                    <img src="/media/photo/WebApp/About.png" alt="SoundMemoMBP" />
                </div>
            </div>
        </div>
    );
}
