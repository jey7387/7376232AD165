import { useEffect, useState } from "react";

import getToken from "../../../logging_middleware/auth";

import Log from "../../../logging_middleware/logger";

function AllNotifications() {

  const [data, setData] = useState([]);

  const [type, setType] = useState("");

  useEffect(() => {

    fetchNotifications();

  }, [type]);

  function fetchNotifications() {

    getToken()

    .then((token) => {

      let url =
      "http://4.224.186.213/evaluation-service/notifications?page=1&limit=10";

      if (type !== "") {

        url =
        url + `&notification_type=${type}`;

      }

      fetch(url, {

        headers: {
          Authorization: `Bearer ${token}`
        }

      })

      .then((res) => res.json())

      .then((result) => {

        setData(result.notifications);

        Log(
          "frontend",
          "info",
          "api",
          "Fetched all notifications"
        );

      });

    });

  }

  function markAsViewed(id) {

    let updated = data.map((item) => {

      if (item.ID === id) {

        return {
          ...item,
          viewed: true
        };

      }

      return item;

    });

    setData(updated);

  }

  return (

    <div
      style={{
        backgroundColor: "#0b1020",
        minHeight: "100vh",
        padding: "20px"
      }}
    >

      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          color: "white"
        }}
      >
        All Notifications
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px"
        }}
      >

        <select
          onChange={(e) => setType(e.target.value)}

          style={{
            padding: "10px",
            borderRadius: "10px"
          }}
        >

          <option value="">
            All
          </option>

          <option value="Event">
            Event
          </option>

          <option value="Result">
            Result
          </option>

          <option value="Placement">
            Placement
          </option>

        </select>

      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          marginTop: "20px"
        }}
      >

        {
          data.map((item) => (

            <div

              key={item.ID}

              onClick={() => markAsViewed(item.ID)}

              style={{

                width: "250px",

                border: "1px solid gray",

                padding: "15px",

                borderRadius: "15px",

                backgroundColor:
                item.viewed ? "#1a1a1a" : "#0b1020",

                color: "white",

                textAlign: "center"

              }}
            >

              <h2>{item.Type}</h2>

              <p>{item.Message}</p>

              <small>{item.Timestamp}</small>

            </div>

          ))
        }

      </div>

    </div>

  );

}

export default AllNotifications;