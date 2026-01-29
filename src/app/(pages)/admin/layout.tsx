import {ReactNode} from "react";
import Header from "~/components/admin/Header";
import Footer from "~/components/shared/Footer";

const Layout = ({children}: Readonly<{ children: ReactNode }>) => {
  return (
    <>
      <Header/>
      <main className='flex-1 mt-[60px]'>
        {children}
      </main>
      <Footer/>
    </>
  );
};

export default Layout;