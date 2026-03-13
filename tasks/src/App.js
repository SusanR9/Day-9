import logo from './logo.svg';
import './App.css';

import React from "react";

/*function Example() {
  return (
    <React.Fragment>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </React.Fragment>
  );
}

function App() {
  return (
    <div className="App">
      <Example />
    </div>
  );
}

export default App;*/


/*import React from "react";

function Paragraphs() {
  return (
    <React.Fragment>
      <p>This is first paragraph.</p>
      <p>This is second paragraph.</p>
    </React.Fragment>
  );
}

export default Paragraphs;*/

/*function Message() {
  return (
    <>
      <h2>Hello</h2>
      <p>This uses shorthand fragment syntax.</p>
    </>
  );
}

export default Message;*/

/*import React from "react";

const items = ["Apple", "Banana", "Orange"];

function ItemList() {
  return (
    <ul>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <li>{item}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}

export default ItemList;*/

/*import "./App.css";

function Profile() {
  return (
    <>
      <h1 className="title">My Profile</h1>
      <p className="description">React Developer</p>
    </>
  );
}

export default Profile;*/

/*import React from "react";

const fruits = ["Apple", "Mango", "Banana"];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

export default FruitList;*/

/*const fruits = ["Apple", "Mango", "Banana"];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li>{fruit}</li>   // ❌ No key
      ))}
    </ul>
  );
}

export default FruitList;*/

/*const users = ["John", "Mary", "David"];

function UserList() {
  return (
    <ul>
      {users.map((user, index) => (
        <li key={index}>{user}</li>
      ))}
    </ul>
  );
}

export default UserList;*/

/*const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Mary" },
  { id: 3, name: "David" }
];

function UserList() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;*/

/*const students = [
  { id: 1, name: "Tom", marks: 80 },
  { id: 2, name: "Anna", marks: 90 }
];

function StudentTable() {
  return (
    <table border="1">
      <tbody>
        {students.map((student) => (
          <React.Fragment key={student.id}>
            <tr>
              <td>{student.name}</td>
              <td>{student.marks}</td>
            </tr>
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;*/


/*const numbers = [1,2,3,4,5,6,7,8];

function EvenNumbers() {
  return (
    <ul>
      {numbers.map((num) =>
        num % 2 === 0 ? <li key={num}>{num}</li> : null
      )}
    </ul>
  );
}

export default EvenNumbers;*/

const categories = [
  {
    id: 1,
    name: "Fruits",
    items: ["Apple", "Mango"]
  },
  {
    id: 2,
    name: "Vegetables",
    items: ["Carrot", "Potato"]
  }
];

function CategoryList() {
  return (
    <div>
      {categories.map((category) => (
        <div key={category.id}>
          <h3>{category.name}</h3>
          <ul>
            {category.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default CategoryList;