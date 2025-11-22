import React from "react";

const Sort = ({
  data,
  setData,
  RangeValue,
  setRangeValue,
  RadioValue,
  setRadioValue,
  SortValue,
  setSortValue,
  btnOrderValue,
  setbtnOrderValue,
  radios,
  sort,
}) => {
  const Trie = (sortType) => {
    switch (sortType) {
      case "sort in ascending order":
        setData([...data].sort((a, b) => a.population - b.population));
        break;
      case "sort in descending order":
        setData([...data].sort((a, b) => b.population - a.population));
        break;
      case "sort in alphabetical order":
        setData(
          [...data].sort((a, b) =>
            a.name.common
              .toLowerCase()
              .localeCompare(b.name.common.toLowerCase())
          )
        );
        break;

      default:
        break;
    }
  };

  return (
    <div className="Sort">
      <ul id="RangeContinent">
        <li>
          <input
            type="range"
            name=""
            id="rangeInp"
            min={4}
            max={250}
            defaultValue={RangeValue}
            onChange={(e) => setRangeValue(e.target.value)}
          />
        </li>
        {radios.map((continent, index) => (
          <li key={index}>
            <input
              type="radio"
              name="ContinentRadio"
              id={continent}
              onChange={(e) => setRadioValue(e.target.id)}
            />
            <label htmlFor={continent}>{continent}</label>
          </li>
        ))}
      </ul>
      <ul id="btns">
        {sort.map((sort, index) => (
          <li key={index}>
            <input
              type="button"
              name=""
              id="sort"
              value={sort}
              onClick={(e) => {
                setbtnOrderValue(e.target.value);
                Trie(e.target.value);
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sort;
