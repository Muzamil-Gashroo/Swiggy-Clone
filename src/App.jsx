import Category from "./components/Category";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import TopRes from "./components/TopRes";
import OnlineDel from "./components/OnlineDel";
import Footer from "./components/Footer";
import Signin from "./components/Signin";
import { LocationProvider } from "./components/LocationContext";
import Orders from "./components/Orders";
import OnSearch from "./components/OnSearch";
import OrdersCategories from "./components/OrdersCategories";
import Admin from "./components/Admin";



function App() {

  
  return (
    
    <LocationProvider>
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Header />
            <Category />
            <TopRes />
            <OnlineDel />
            <Footer />
          </>
        }
      />
      <Route  
        path="/auth" 
        element={  
          <>
            <Signin />
        
    
           </>
        }
      />
      
      <Route 
      path="/orders"
      element={
        <>
       
        <Orders />

        </>
      }
      
      />
      <Route 
      path="/search"
      element={
        <>
       
        <OnSearch />

        </>
      }
      
      />

      <Route 
      path="/orders-categories"
      element={
        <>
       
        <OrdersCategories />

        </>
      }
      
      />
      <Route 
      path="/dashboard"
      element={
        <>
       
        <Admin />

        </>
      }
      
      />

    </Routes>

    </LocationProvider>

  );
}

export default App;