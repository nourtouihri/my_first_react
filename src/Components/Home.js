import React from "react";
import Navbar from "./Navbar";
import BannerBackground from "../Assets/home-banner-background.png";
import BannerImage from "../Assets/home-banner-image.png";
import { FiArrowRight } from "react-icons/fi";
const Home = () => {
    return (
        <div className="home-container">
        <Navbar />
        <div className="home-banner-container">
            <div className="home-bannerImage-container">
                <img src={BannerBackground} alt="" />
            </div>
            <div className="home-text-section">
                <h1 className="primary-heading">
                    your favourite food delivered hot and fresh
                </h1>
                <p className="primary-text">
                    healthy switcher chefs do all the preps work,  like peeding,  chopping
                     & marinating,  so you can cook delicious meals in minutes.
                </p>
                <button className="secondary-button"> 
                    Order Now<FiArrowRight />
                </button >
                </div>
                <div className="home-image-container"> 
                    <img src={BannerImage}></img>
                </div>
            
        </div>
        </div>
        );
}
export default Home;