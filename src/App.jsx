import './App.css';
import { RouterProvider } from "react-router-dom";
import { router } from "./Components/Route";
import Login from './Components/Login';
import ConformationModel from './Components/ConformationModel';



function App() {

     return (
          <>
               <RouterProvider router={router} />
               {/* <ConformationModel
                    title="Delete Post?"
                    description="Are you sure you want to delete this post? This action cannot be undone"
               /> */}
              

          </>



     );
}

export default App;
