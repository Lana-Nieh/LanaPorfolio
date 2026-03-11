import { Link } from "wouter";

export default function BlackBird() {
    return (
        <div className="flex min-h-screen w-full items-center justify-center px-4">
            <Link href="/" className="fixed top-6 right-8 z-50 text-sm underline underline-offset-4">Back</Link>
            <video controls className="w-full max-w-4xl rounded-4xl" 
            src="/media/video/BlackBird.mov" />
        </div>
    );
}