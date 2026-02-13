import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Logout() {

    const navigate = useNavigate();
    useEffect(() => {
        localStorage.removeItem('loginData');
        toast.success("Logout Successfully");
        setTimeout(() => {
            navigate("/login");
        }, 1000);
    }, );   
      
}

export default Logout;
