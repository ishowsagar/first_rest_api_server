//* importing node module with using keyword 'node:'
import http from "node:http";

// todo- creating server with method defined on http
//*  it comes with 2 params --> request and response ( all happens thru a cycle we will learn that alter deeply)
const PORT = 8000;
const server = http.createServer((request, response) => {
  // todo --> working on request ( made by client), invoking methods to recieve info abt req to process it
  if (request.url === "/api") {
    console.log(request.url);
  }

  //* send data over HTTp & ends the response with this 👇

  //!end method is an obj accepts 3 params --> data to send,char-set(set by default),callback function
  //*   we could send several chuks of data with .write method
  response.write("this is some data chunk");
//   response.write("this is some more data chunk");
  //!   always have to call -->.end, otherwise server wouldn't know when to edn response back
  response.end(
    "hello from the Denver.jr server!",
    "utf-8",
    () => console.log("response end cb fnc")
    // *  everytime we refresh page after starting server,it executes process means end --> 3 times
  );
});

// !server sends a response on PORT & listen on that port to send back response
server.listen(PORT, () => console.log(`server running on port : ${PORT}`));
// console.log("hello node");

// console.log("hello node");

// if (request.url === "/api") {
//   console.log(request.url);
//  send data over HTTp & ends the response with this 👇
//   response.end(
//     "hello from the Denver.jr server!",
//     "utf-8",
//     () => console.log("response end cb fnc")
//     // *  everytime we refresh page after starting server,it executes process means end --> 3 times
//   );
// }
