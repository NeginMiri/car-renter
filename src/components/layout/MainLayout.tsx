import Footer from "../UI/Footer"
import Header from "../UI/Header"



const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

export default MainLayout