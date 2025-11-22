import React, { useEffect, useState } from "react";
import Articles from "./Articles";
import axios from "axios";
const Form = () => {
  const [Name, setName] = useState("");

  const [Content, setContent] = useState("");

  const [Error, setError] = useState(false);

  const [Good, setGood] = useState(false);

  const [BlogData, setBlogData] = useState([]);

  const getData = () => {
    axios
      .get("http://localhost:3002/articles")
      .then((res) => setBlogData(res.data));
  };

  useEffect(() => getData(), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Content.length < 148) {
      alert("Your Content should contain at least 148 chraracter!");
      setError(true);
      setGood(false);
    } else {
      setError(false);
      setGood(true);
      axios
        .post("http://localhost:3002/articles", {
          authors: Name,
          comment: Content,
          date: Date.parse(new Date()),
        })
        .then(() => {
          setName("");
          setContent("");
          getData();
        });

      // axios.delete("http://localhost:3002/articles/a65c");
    }
  };

  return (
    <div className="formContain">
      <ul id="Title">
        <li>
          <h1> BLOG</h1>
        </li>
        <li>
          <form
            action=""
            onSubmit={(e) => {
              handleSubmit(e);
            }}
          >
            <input
              type="text"
              name=""
              id="nameInp"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
              value={Name}
            />
            <textarea
              style={{
                border: Error
                  ? "2px solid red"
                  : "2px solid rgb(100, 187, 241)",
              }}
              name=""
              id="Textarea"
              placeholder=" Message "
              onChange={(e) => {
                setContent(e.target.value);
                console.log(Content);
              }}
              value={Content}
            ></textarea>
            {Error && ( // if Error is true , you'll display a <p>, else nothing
              <p id="Error">
                Your Content should contain at least 148 chraracter !
              </p>
            )}
            {Good && <p id="Good"> That's better </p>}
            <input type="submit" name="" id="submit" value="Submit" />
          </form>
        </li>
      </ul>
      <div className="formResult">
        {BlogData.sort((a, b) => b.date - a.date).map((blog, index) => (
          <Articles
            BlogData={blog}
            setBlogData={setBlogData}
            Content={Content}
            setContent={setContent}
            key={index}
            getData={getData}
          ></Articles>
        ))}
      </div>
    </div>
  );
};

export default Form;
