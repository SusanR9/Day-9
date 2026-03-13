import logo from './logo.svg';
import './App.css';
import React from "react";
/**const fruits = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Mango" },
  { id: 3, name: "Banana" },
  { id: 4, name: "Orange" }
];

function FruitList() {
  return (
    <React.Fragment>
      <h2>Fruit List</h2>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>{fruit.name}</li>
        ))}
      </ul>
    </React.Fragment>
  );
}

export default FruitList;*/

/*import React from "react";

const users = [
  { id: 1, name: "John", age: 25 },
  { id: 2, name: "Mary", age: 28 },
  { id: 3, name: "David", age: 22 }
];

function UserTable() {
  return (
    <React.Fragment>
      <h2>User Table</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <React.Fragment key={user.id}>
              <tr>
                <td>{user.name}</td>
                <td>{user.age}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </React.Fragment>
  );
}

export default UserTable;*/



/*const tasks = [
  { id: 1, task: "Learn React", completed: true },
  { id: 2, task: "Practice Coding", completed: false },
  { id: 3, task: "Build Project", completed: true }
];

function TaskList() {
  return (
    <>
      <h2>Completed Tasks</h2>
      <ul>
        {tasks.map((task) =>
          task.completed ? (
            <li key={task.id}>{task.task}</li>
          ) : null
        )}
      </ul>
    </>
  );
}

export default TaskList;*/



const numbers = [23, 67, 45, 89, 12, 76, 54, 30];
function NumberList() {
  return (
    <>
      <h2>Numbers Greater Than 50</h2>
      <ul>
        {numbers.map((num, index) =>
          num > 50 ? <li key={index}>{num}</li> : null
        )}
      </ul>
    </>
  );
}

export default NumberList;
