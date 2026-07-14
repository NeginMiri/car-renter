import MainLayout from "../components/layout/MainLayout"
import Baner from "../components/UI/Baner"
import Car from "../components/UI/Car"
import Customers from "../components/UI/Customers"
import Featured from "../components/UI/Featured"
import Hearo from "../components/UI/Hearo"
import Subscribe from "../components/UI/Subscribe"


function Home() {
 

  return (
   

<MainLayout>
<Hearo />
<Featured />
<Car />
<Baner />
<Customers />
<Subscribe />
</MainLayout>


   
  )
}

export default Home
