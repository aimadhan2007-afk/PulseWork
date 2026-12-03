import { useState } from "react";

function Basics() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Name: ${name}\nEmail: ${email}\nAge: ${age}`);
  };

  return (
    <div className="bg-purple-200 dark:bg-gray-800 px-6 py-6 ring shadow-xl ring-gray-900/5">
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input placeholder="Enter your name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <label>Email:</label>
        <input placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <label>Age:</label>
        <input placeholder="Enter your age" border-2 border-gray-300 rounded-md p-2
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <hr />

      <h2>Entered Details</h2>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Age: {age}</p>
    </div>
  );
}

export default Basics;