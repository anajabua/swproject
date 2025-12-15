import React, { useEffect, useState } from "react";
import "../style.css";

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/api_contacts.php")
      .then((res) => res.json())
      .then((data) => {
        setContacts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching contacts:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading contacts...</p>;

  return (
    <section className="contacts-section">
      <div className="block">
        <h2><i className="fa-regular fa-address-book"></i> Contact List</h2>
        <ul>
          {contacts.map((contact) => (
            <li key={contact.id}>
              <i className="fa-regular fa-user"></i> {contact.name} - {contact.email}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contacts;
