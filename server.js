//* importing node module with using keyword 'node:'
import http from "node:http";
import { GetDataFromDb } from "./database/db.js";
import { getDataByPathParams } from "./utils/getDataByPathParams.js";
import { getDataByQueryParams } from "./utils/getDataByQueryParams.js";
import { sendJSONResponse } from "./utils/sendJsonResponse.js";

//*  it comes with 2 params --> request and response ( all happens thru a cycle we will learn that alter deeply)
const PORT = 8000;
const server = http.createServer(async (request, response) => {
  const destination = await GetDataFromDb();

  // *Use the URL constructor and pass in the relative and base urls
  const urlObj = new URL(request.url, `http://${request.headers.host}`);
  // *Use the fromEntries() method on the Object class .
  const queryObj = Object.fromEntries(urlObj.searchParams);

  console.log(queryObj);
  //!   might have to learn more about pathname as url could be more thna /api
  // todo --> working on request ( made by client), invoking methods to recieve info abt req to process it
  if (urlObj.pathname === "/api" && request.method === "GET") {
    let filteredData = getDataByQueryParams(destination, queryObj);

    sendJSONResponse(response, 200, filteredData);
  } else if (
    request.url.startsWith("/api/continent") &&
    request.method === "GET"
  ) {
    // * pops the string whatever continent wrote in last in the url seperated by /
    const continent = request.url.split("/").pop();
    const filteredData = getDataByPathParams(
      destination,
      "continent",
      continent
    );
    sendJSONResponse(response, 200, JSON.stringify(filteredData));
  } else if (
    request.url.startsWith("/api/country") &&
    request.method === "GET"
  ) {
    const country = request.url.split("/").pop();
    const filteredData = getDataByPathParams(destination, "country", country);
    sendJSONResponse(response, 200, filteredData);
  } else {
    sendJSONResponse(response, 404, {
      error: "not found",
      message: "The requested route does not exist",
    });
  }
});

// !server sends a response on PORT & listen on that port to send back response
server.listen(PORT, () => console.log(`server running on port : ${PORT}`));
