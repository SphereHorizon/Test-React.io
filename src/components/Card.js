import React from "react";
const Card = ({ Country }) => {
  // NOW Country had give its data to CARDS, KNOW IT HAVE ACCESS TO THE COUNTRIES
  // console.log(Country);
  return (
    <li className="card">
      <img src={Country.flags.png} alt="" />

      <div className="infos">
        <h2>{Country.name.common}</h2>
        <h3>Capital: {Country.capital}</h3>
        <p>Population: {Country.population.toLocaleString()}</p>
      </div>
    </li>
  );
};

export default Card;
