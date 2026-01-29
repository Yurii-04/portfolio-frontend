'use client'

import Logo from "~/components/shared/Logo";
import {Button} from "~/components/ui/button";
import {logoutAction} from "~/app/actions/logout.action";

const Header = () => {
  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border'>
      <nav className='flex items-center justify-between py-3 px-5'>
        <Logo href='/admin'/>
        <Button variant='secondary' onClick={() => logoutAction()}>Logout</Button>
      </nav>
    </header>
  );
};

export default Header;