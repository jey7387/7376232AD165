const authUrl = "http://4.224.186.213/evaluation-service/auth";

function getToken() {
  return fetch(authUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: "jeyalakshmi.ad23@bitsathy.ac.in",
      name: "jeyalakshmi m",
      rollNo: "7376232ad165",
      accessCode: "uKaJfm",
      clientID: "761aafe5-b4a5-4e1a-bf8a-16bac2653a35",
      clientSecret: "sGVCtCkUKUSWyZDN"
    }) 

  })

  .then((res) => res.json())

  .then((data) => {
    return data.access_token;
  });

}

export default getToken;

