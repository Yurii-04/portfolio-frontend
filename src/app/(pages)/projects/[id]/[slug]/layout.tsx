import {ReactNode} from "react";
import Header from "~/components/project/Header";
import Footer from "~/components/shared/Footer";

const Layout = ({children}: Readonly<{ children: ReactNode }>)=> {
  return (
    <>
      <Header/>
      <main className='flex-1 mt-[62px]'>
        {children}
      </main>
      <Footer/>
    </>
  );
};

export default Layout;