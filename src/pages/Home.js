import React from "react"
import Heading from "../components/Header";
import SectionWelcome from "../components/SectionWelcome";
import SectionHotDishes from "../components/SectionHotDishes";
const Home = () => {
    return (
        <div>
            <Heading />
            <SectionWelcome/>
            <SectionHotDishes/>
        </div>
    );
};
export default Home;
