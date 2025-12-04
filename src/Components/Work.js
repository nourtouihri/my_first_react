import React from "react";
import PickMeals from "../Assets/pick-meals-image.png";
import ChooseMeals from "../Assets/choose-image.png";
import DeliveryMeals from "../Assets/delivery-image.png";
const Work = () => {
    const workInfoDate=[{
        image: PickMeals,
        title: "Pick Meals",
        text: "Choose from our wide variety of meals, tailored to your taste and dietary needs.",
    },
    {
        image: ChooseMeals,
        title: "Choose Meals",
        text: "Select your favorite meals and customize them to suit your preferences.",
    },
    {
        image: DeliveryMeals,
        title: "Delivery Meals",
        text: "Enjoy fast and reliable delivery right to your doorstep, keeping your meals fresh and hot.",
    }, 
];
    return(
        <div className="work-section-wrapper">
            <div className="work-section-top">
                <p className="primary-subheading">How it works</p>
                <h1 className="primary-subheading">How we work</h1>
                <p className="primary-text">Food Lover </p>
                  </div>
            <div className="work-section-bottom">
                {
                workInfoDate.map((data) => (
                        <div className="work-section-info">
                            <div className="info-boxes-img-container">
                            <img src={data.image} alt="" />
                            </div>
                            <h2 className="secondary-heading">{data.title}</h2>
                            <p className="primary-text">{data.text}</p>
                        </div>
                    ))}
                </div>
            
        </div>
    );


    };
export default Work;