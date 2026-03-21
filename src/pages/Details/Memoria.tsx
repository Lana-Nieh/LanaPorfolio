import { useLocation } from "wouter";

export default function Memoria() {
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
        <div>
            <button onClick={handleBack} className="fixed top-6 right-8 z-50 text-sm underline underline-offset-4 cursor-pointer bg-transparent border-none">Back</button>
        </div>
    );
}