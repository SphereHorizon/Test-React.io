import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card";
import Sort from "./Sort";
const Countries = () => {
  // NEW FECTH METHOD WITH AXIOS : INSTALL IN ADVANCE AXIOS " npm i axios" => will appear in dependencies : useEffect(())
  const [data, setData] = useState([]); // instead to sore the flags in a array like that : const array = [], in react we will use this method with "data : actual stored value", "u
  // seState([]) : the box where react will keeps this value, and  "setData: the only way to modifie the value ":  so: 1. REACT store ftech's results in useState.   2. we use setData to recover ( recuperer) datas in useState, on keep them into "data".   3. "data" will get know the fetch's results, and we can know use "data" for a map  / !!! It's also like that we work with variable in REACT
  const [RangeValue, setRangeValue] = useState(36); // => const RangeValue = 36;
  const [RadioValue, setRadioValue] = useState();
  const [SortValue, setSortValue] = useState();
  const [btnOrderValue, setbtnOrderValue] = useState();
  const radios = ["Africa", "America", "Asia", "Europe", "Oceania"];
  const sort = [
    "sort in ascending order",
    "sort in descending order",
    "sort in alphabetical order",
  ];

  useEffect(() => {
    // useEffect => that mean the axios will work only when the composant Countries will be display
    axios
      .get(
        "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,continents"
      )
      .then((res) => setData(res.data));
  }, []);

  // NEW METHOD FOR THE MAP, WE WON'T DO : body.innertHtml = data.map ect... / we will going into the parents ( the ul here) and we will do a map of <li> inside it
  return (
    <div className="Countries">
      <Sort // SENDS DATAS' FATHER TO THE CHILD
        data={data}
        setData={setData}
        RangeValue={RangeValue}
        setRangeValue={setRangeValue}
        RadioValue={RadioValue}
        setRadioValue={setRadioValue}
        SortValue={SortValue}
        setSortValue={setSortValue}
        radios={radios}
        sort={sort}
        btnOrderValue={btnOrderValue}
        setbtnOrderValue={setbtnOrderValue}
      />
      <ul id="map">
        {console.log(btnOrderValue)}
        {data
          .filter((country) => country.continents.includes(RadioValue))
          .slice(0, RangeValue)
          .map((country, index) => (
            // Each element rendered in a list needs a unique "key"
            // so React can track which item changes, is added, or removed.
            // Here we use "index" just for simplicity (0, 1, 2, ...),
            // but it's better to use something unique from the data,
            // like country.cca3 (ISO code).

            // Instead of writing <li> directly here,
            // we delegate the rendering to a child component <Card />.
            // We pass one "country" object as a prop called "Country".
            // Inside <Card />, we can use it via props.Country
            // or directly destructure it: ({ Country }).
            <Card key={index} Country={country} />
            //PROPS: method 2 in a map
            // TO USE THE PARENT'S "data" in the child, we'll add to Card Country, and add in the Card rsc parameter ({Country}), so Card will be access to each country at each step of the map
          ))}
      </ul>
    </div>
  );
};

export default Countries;
