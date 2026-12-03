import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function DashboardLayout() {


    return(
        <>
        <header>
            <h2>
                Student Workspace
            </h2>
        </header>
        <Navbar/>
        <main>
            <Outlet/>
        </main>
        </>
    )
}