import axios from "axios";
import React, { useState } from "react";

const Articles = ({ BlogData, setBlogData, Content, setContent, getData }) => {
  const [IsEditing, setIsEditing] = useState(false);
  const [EditContent, setEditContent] = useState("");

  const dataStamp = (date) => {
    let Newdate = new Date(date).toLocaleDateString("en-En", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
    return Newdate;
  };

  const EditFunction = (e) => {
    const data = {
      authors: BlogData.authors,
      comment: EditContent ? EditContent : BlogData.comment,
      date: BlogData.date,
      LastUpdateDate: Date.parse(new Date()),
    };

    axios
      .put(`http://localhost:3002/articles/${BlogData.id}`, data)
      .then((res) => {
        setIsEditing(false);
        getData();
      });
  };

  const DeleteFunction = (e) => {
    axios
      .delete(`http://localhost:3002/articles/${BlogData.id}`)
      .then((res) => getData());
  };

  console.log(BlogData.id);

  return (
    <div
      className="Articles"
      style={{ background: IsEditing ? "rgba(167, 213, 239, 1)" : "white" }}
    >
      <ul id="NameDate">
        <li>
          <h3>{BlogData.authors}</h3>
        </li>
        <li>
          <p> Posted the {dataStamp(BlogData.date)} </p>
          {BlogData.LastUpdateDate && (
            <p> Edit the {dataStamp(BlogData.LastUpdateDate)} </p>
          )}
        </li>
      </ul>
      {IsEditing ? (
        <textarea
          id="TextEdit"
          autoFocus // allow to modifie the text without to click on the textarea
          defaultValue={BlogData.comment}
          onChange={(e) => setEditContent(e.target.value)}
        ></textarea>
      ) : (
        <p id="TheComment">{BlogData.comment}</p>
      )}
      <ul id="DeleteModifieBtn">
        <button
          onClick={(e) => {
            window.confirm("Do you really want to delete it ?") &&
              DeleteFunction();
          }}
        >
          Delete
        </button>
        {IsEditing ? (
          <button
            onClick={() => {
              EditFunction();
            }}
          >
            {" "}
            Valider{" "}
          </button>
        ) : (
          <button
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Edit
          </button>
        )}
      </ul>
    </div>
  );
};

export default Articles;
