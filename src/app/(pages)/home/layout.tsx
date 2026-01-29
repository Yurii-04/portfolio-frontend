import Header from "~/components/home/Header";
import {ReactNode} from "react";
import Footer from "~/components/shared/Footer";

const Layout = ({children}: Readonly<{ children: ReactNode }>)=> {
  return (
    <>
      <Header/>
      <main className='flex-1 mt-[52px]'>
        {children}
      </main>
      <Footer/>
    </>
  );
};

export default Layout;