import Link from "next/link";
export default function NotFound() { return <div className="purple grid min-h-screen place-items-center px-6 text-center"><div><h1 className="h1">This page does not exist</h1><Link href="/" className="mt-6 inline-block underline">Return to the homepage</Link></div></div>; }
