import React from "react";
import  Card  from "../components/Card";

export default function Index() {
    let isLoggedIn = true;
    let content;

    if (isLoggedIn) {
        content = <h2>Umid</h2>;
    } else {
        content = <h2>Ahmad</h2>;
    }

    const cars = [
        { model: "BMW", id: 1 },
        { model: "MCLAREN", id: 2 },
        { model: "BUGATTI", id: 3 },
    ];

    const list = cars.map((car) => (
        <div key={car.id} className="text-lg font-medium">
            {car.model}
        </div>
    ));

    function handleClick() {
        alert("Click Me!");
    }

    return (
        <>
            <h1 className="index text-2xl font-bold mb-4">MuhammadAli</h1>
            <Card />
            {content}
            <div className="mt-4 space-y-2">{list}</div>
            <button onClick={handleClick}>button</button>
        </>
    );
}
