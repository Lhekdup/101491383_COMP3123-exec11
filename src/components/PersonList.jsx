import axios from "axios";
import { useState, useEffect } from "react";
import "./PersonList.css";

export default function PersonList() {
  const [person, setPersons] = useState([]);

  const fetchPersons = () => {
    axios
      .get(`https://randomuser.me/api/?results=10&exc=nat`)
      .then((response) => {
        setPersons(response.data.results);
      })
      .catch((error) => {
        console.error("There was an error fetching the persons!", error);
      });
  };

  useEffect(fetchPersons, []);

  return (
    <div className="container">
      <h2 className="title">User List</h2>

      {person.map((user, index) => (
        <div className="card" key={index}>
          {/* Header bar */}
          <div className="card-header">
            {`${user.name.title} ${user.name.first} ${user.name.last}`} -{" "}
            {user.id?.value || "N/A"}
          </div>

          {/* Content Section */}
          <div className="card-content">
            {/* Left column image */}
            <div className="card-image">
              <img src={user.picture.large} alt="User" />
              <button className="details-btn">Details</button>
            </div>

            {/* Right column details */}
            <div className="card-details">
              <p>User Name: <strong>{user.login.username}</strong></p>
              <p>Gender: {user.gender.toUpperCase()}</p>
              <p>Time Zone Description: {user.location.timezone.description}</p>
              <p>Address: {`${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country}`}</p>
              <p>Email: {user.email}</p>
              <p>Birth Date and Age: {user.dob.date} ({user.dob.age})</p>
              <p>Register Date: {user.registered.date}</p>
              <p>Phone#: {user.phone}</p>
              <p>Cell#: {user.cell}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
