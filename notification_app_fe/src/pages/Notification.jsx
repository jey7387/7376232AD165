import { useEffect, useState } from "react";
import Log from "../../../logging_middleware/logger";

import getToken from "../../../logging_middleware/auth";
import "./notification.css";

function Notification() {

  const [data, setData] = useState([]);

  useEffect(() => {

    fetchNotifications();

  }, []);

function fetchNotifications() {

  getToken()

  .then((token) => {

    fetch("http://4.224.186.213/evaluation-service/notifications", {

      headers: {
        Authorization: `Bearer ${token}`
      }

    })

    .then((res) => res.json())

    .then((result) => {

      let notifications = result.notifications;

      notifications.sort((a, b) => {

        let valueA = getPriority(a.Type);

        let valueB = getPriority(b.Type);

        if (valueA === valueB) {

          return new Date(b.Timestamp) - new Date(a.Timestamp);

        }

        return valueB - valueA;

      });

      let top10 = notifications.slice(0, 10);

      setData(top10);

    });

  });

}

  function getPriority(type) {
    if (type === "Placement") {
      return 3;
    }
    if (type === "Result") {
      return 2;
    }
    return 1;
  }
  return (

  <div>

    <h1 style={{ textAlign: "center" }}>
      Top 10 Notifications
    </h1>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center"
      }}
    >

      {
        data.map((item) => (

          <div

            key={item.ID}

            style={{

              border: "1px solid gray",

              width: "250px",

              padding: "15px",

              borderRadius: "10px",

              boxShadow: "0px 0px 5px lightgray"

            }}
          >

            <h3>{item.Type}</h3>

            <p>{item.Message}</p>

            <small>{item.Timestamp}</small>

          </div>

        ))
      }

    </div>

  </div>

);
}

export default Notification;




