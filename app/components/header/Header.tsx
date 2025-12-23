import Link from "next/link";


export default function Header({title}: {title: string}) {
    return (
        <header className="p-4 bg-gray-800 text-white">
            <h1 className="text-2xl font-bold">{title}</h1>
            <ul className="flex space-x-4 mt-2">
                <li>
                    <Link href="/" className="text-blue-400 hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="text-blue-400 hover:underline">About</Link>
                </li>
            </ul>
        </header>
    );  
}