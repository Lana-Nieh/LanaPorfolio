import { Link } from "wouter";

export default function BlackBird() {
    return (
        <div className="flex flex-col items-center justify-center w-full">
            <Link href="/" className="fixed top-6 right-8 z-50 text-sm underline underline-offset-4">Back</Link>
            <video controls className="block mx-auto w-full max-w-4xl rounded-4xl mt-20" 
            src="/media/video/BlackBird.mov" />
        </div>
    );
}