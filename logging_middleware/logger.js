import url from "./constants";
import getToken from "./auth";
function Log(stack, level, packageName, message) {
  getToken()
  .then((token) => {
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({

       stack: stack,

        level: level,

        package: packageName,

        message: message

      })

    });

  });

}

export default Log;