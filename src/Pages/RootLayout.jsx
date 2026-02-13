import Snowfall from "react-snowfall";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <>
            <Navbar />
            <Snowfall color="#ffff" snowflakeCount={400} />
            <Outlet />
        </>
    );
}
