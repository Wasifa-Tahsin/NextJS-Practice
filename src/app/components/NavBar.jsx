"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function NavBar() {
  const pathname = usePathname();
  console.log(pathname);
  if (!pathname.includes("dashboard"))
  {
return (
      <div className="flex justify-center">
        <ul className="flex items-center gap-5">
          <Link href="/">
            <li>Home</li>
          </Link>
          <Link href="/about">
            <li>About</li>
          </Link>
          <Link href="/services">
            <li>Services</li>
          </Link>
        </ul>
      </div>
    );
  }
  else{
    return <></>
  }
    
}
