async function loginViaAPI(request) {
  const response = await request.post("https://reqres.in/api/login", {
    data: {
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    },
  });

  const body = await response.json();

  return body.token;
}

module.exports = { loginViaAPI };
