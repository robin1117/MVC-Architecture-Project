import React from "react";
import Layout from "./Layout";

const Index = ({ todos }) => {
  return (
    <Layout title="Todo_App">
      <form action="/todos" method="post">
        <input type="text" name="title" required />
        <button>Add Too</button>
      </form>
      <ul>
        {todos.map(({ _id, title, completed }) => {
          return (
            <li key={_id.toString()}>
              <span style={{ textDecoration: completed ? "line-through" : "" }}>
                {title}
              </span>
              <button id="del" data-id={_id.toString()}>
                Delete
              </button>
              <button id="dn" data-id={_id.toString()}>
                Done
              </button>
            </li>
          );
        })}
      </ul>
    </Layout>
  );
};

export default Index;
