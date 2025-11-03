"use client"

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

const GITHUB_URL = "https://github.com/TTB8/tsender"; // set once

type HeaderProps = {
    logoSrc?: string;
    className?: string;
};

export default function Header({ logoSrc, className }: HeaderProps) {
    return (
        <header
            className={`w-full border-b border-gray-200/60 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 ${className ?? ""}`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                {/* Left cluster: Logo/Title + GitHub */}
                <div className="flex items-center gap-3">
                    {logoSrc ? (
                        <Image
                            src={logoSrc}
                            alt="tsender logo"
                            width={28}
                            height={28}
                            className="rounded"
                            priority
                        />
                    ) : null}

                    <span className="text-lg font-semibold tracking-tight">tsender</span>

                    <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium transition hover:bg-gray-50 active:scale-[0.99]"
                        aria-label="Open GitHub repository"
                    >
                        <FaGithub aria-hidden="true" />
                        <span>GitHub</span>
                    </a>
                </div>

                {/* Right: Connect */}
                <div className="flex items-center">
                    <ConnectButton chainStatus="icon" showBalance={false} accountStatus="address" />
                </div>
            </div>
        </header>
    );
}
