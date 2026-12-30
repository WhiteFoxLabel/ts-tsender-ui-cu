// components/Header.jsx
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between p-4 border-b border-gray-200">
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-3">
        <Image src="/logo.png" alt="tsender logo" width={40} height={40} />
        <h1 className="text-2xl font-bold">tsender</h1>
      </div>

      {/* Right: GitHub + Connect Button */}
      <div className="flex items-center gap-4">
        <a
          href="https://github.com/WhiteFoxLabel/tsender"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub repository"
          className="text-2xl hover:opacity-75 transition-opacity"
        >
          <FaGithub />
        </a>
        <ConnectButton />
      </div>
    </header>
  );
}