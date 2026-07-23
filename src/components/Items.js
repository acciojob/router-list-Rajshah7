import React from "react";
import { useParams } from "react-router-dom";

const items = {
    1: {
      title: "Item 1",
      description: "Description for Item 1",
    },
    2: {
      title: "Item 2",
      description: "Description for Item 2",
    },
    3: {
      title: "Item 3",
      description: "Description for Item 3",
    },
  };


const Items = () => {


    const {id} = useParams();


    const item = items[id];
    return (
        <div>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
      </div>
    )
}

export default Items;