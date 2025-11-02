"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

export default function AboutPage() {
  const router = useRouter();
  const isLogin = false;
  const handleNavigation = () => {
    if (isLogin) {
      router.push("/about/address");
    } else {
      router.push("/");
    }
  };
  return (
    <div className="font-bold text-center">
      <p>AboutPage</p>

      <p>
        <Link href="/about/address">Address Page</Link>
      </p>
      <button type="button" onClick={handleNavigation}>
        Address page
      </button>
    </div>
  );
}
