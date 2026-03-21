import { useLocation } from "wouter";

export default function BlackBird() {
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
        <div className="flex min-h-screen w-full items-center justify-center px-4">
            <button onClick={handleBack} className="fixed top-6 right-8 z-50 text-sm underline underline-offset-4 cursor-pointer bg-transparent border-none">Back</button>
            <video controls className="w-full max-w-4xl rounded-4xl" 
            src="/media/video/BlackBird.mov" />
        </div>
    );
}