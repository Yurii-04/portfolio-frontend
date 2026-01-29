'use client'

import {Button} from "~/components/ui/button";
import Logo from "~/components/shared/Logo";
import {useRouter} from "next/navigation";
import {ArrowLeft} from "lucide-react";

const Header = () => {
  const router = useRouter();

  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border'>
      <nav className='flex items-center justify-between py-3 px-5'>
        <Logo/>
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft />
          Back
        </Button>
      </nav>
    </header>
  );
};

export default Header;