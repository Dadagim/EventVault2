import Home from  '../pages/Home.jsx'
import EventList from  '../pages/EventList.jsx'
import EventDetail from "../pages/EventDetail.jsx";
import VenueList from  '../pages/VenueList.jsx'
import VenueDetail from  '../pages/VenueDetail.jsx'
import CheckOut from "../pages/CheckOut.jsx";
import {Routes, Route} from "react-router-dom";
import Dashboard from "../pages/Dashboard.jsx";
import MyBooking from "../pages/MyBooking.jsx";
import AuthForm from "../pages/AuthForm.jsx";


function AppRoutes() {
    return (
        <Routes>
            <Route path={"/"} element={<Home />} />
            <Route path={"/login"} element={<AuthForm />} />
            <Route path="/register" element={<AuthForm />} />
            <Route path="/checkout/:eventId" element={<CheckOut />} />
            <Route path={'/events'} element={<EventList />} />
            <Route path={'/event/:slug'} element={<EventDetail />} />
            <Route path={"/venues"} element={<VenueList />} />
            <Route path={"/venues/:slug"} element={<VenueDetail />} />
            <Route path={"/dashboard"} element={<Dashboard />} />
            <Route path={"/myBooking"} element={<MyBooking />} />
        </Routes>
    );
}

export default AppRoutes;