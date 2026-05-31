import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ChatWidget } from "../ChatWidget";
import { FloatingDock } from "@/components/ui/FloatingDock";
import { useLocation } from "wouter";

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  const [location] = useLocation();
  const hideChat = location.startsWith('/admin') || location.startsWith('/portfolio');

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#050505] text-white">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      {!hideChat && <ChatWidget />}
      <FloatingDock />
    </div>
  );
}
