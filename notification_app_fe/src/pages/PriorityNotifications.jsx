import { useEffect, useState } from "react";

import getToken from "../../../logging_middleware/auth";

function PriorityNotifications() {

  const [data, setData] = useState([]);

  useEffect(() => {

    fetchNotifications();

  }, []);

  function fetchNotifications() {

    getToken()

    .then((token) => {

      fetch(
        "http://4.224.186.213/evaluation-service/notifications?page=1&limit=10",

        {

          headers: {
            Authorization: `Bearer ${token}`
          }

        }

      )

      .then((res) => res.json())

      .then((result) => {

        let notifications = result.notifications;

        notifications.sort((a, b) => {

          return getPriority(b.Type)
          - getPriority(a.Type);

        });

        setData(notifications);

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

    <div style={{ padding: "20px" }}>

      <h1>Priority Notifications</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >

        {
          data.map((item) => (

            <div

              key={item.ID}

              style={{

                width: "250px",

                border: "1px solid gray",

                padding: "15px",

                borderRadius: "10px"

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

export default PriorityNotifications;