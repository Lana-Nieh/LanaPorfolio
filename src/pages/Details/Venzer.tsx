import { Link } from "wouter";

export default function Venzer() {
    return (
        <div>
            <Link href="/" className="fixed top-6 right-8 z-50 text-sm underline underline-offset-4">Back</Link>
            <picture className="flex flex-col gap-20 justify-center my-30">
                <img className="flex flex-row justify-center w-200 block mx-auto"
                src="/media/photo/3DModeling/Main.png" alt="Venzer" />
                <img className="flex flex-row justify-center w-200 block mx-auto"
                src="/media/photo/3DModeling/2.jpg" alt="Venzer" />
                <img className="flex flex-row justify-center w-200 block mx-auto"
                src="/media/photo/3DModeling/3.jpg" alt="Venzer" />
                <img className="flex flex-row justify-center w-200 block mx-auto"
                src="/media/photo/3DModeling/4.jpg" alt="Venzer" />
                <img className="flex flex-row justify-center w-200 block mx-auto"
                src="/media/photo/3DModeling/6.png" alt="Venzer" />
                <img className="flex flex-row justify-center w-200 block mx-auto"
                src="/media/photo/3DModeling/7.png" alt="Venzer" />
                <img className="flex flex-row justify-center w-200 block mx-auto"
                src="/media/photo/3DModeling/1.jpg" alt="Venzer" />
            </picture>
        </div>
    );
}