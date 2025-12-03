---

## 5️⃣ Setting Response Headers & Status Code

```js
response.statusCode = 200; // Sets the HTTP status code
response.setHeader("Content-Type", "application/json"); // Sets the response type
```

➡️ `statusCode` lets you tell the client if the request was successful (200 = OK, 404 = Not Found, etc).
➡️ `setHeader` is used to send extra info, like what type of data you’re sending (JSON, HTML, etc).

---

## 6️⃣ How to Check Headers & Status Code

- In VS Code: Use Thunder Client or REST Client extension. After sending a request, look in the "Headers" tab for `Content-Type` and `statusCode`.
- In Browser: Open DevTools (F12), go to the Network tab, click your request, and check "Response Headers".
- In Postman/Insomnia: Send a request and look in the response headers section.

---

# 🚀 Node.js HTTP Server: Your First Steps!

Welcome to your first Node.js backend project! Let's break down what you're doing in `server.js` with friendly notes and creative arrows:

---

## 1️⃣ Import the HTTP Module

```js
import http from "node:http";
```

➡️ This brings in Node's built-in HTTP tools, letting you create web servers without extra packages!

---

## 2️⃣ Set the Port

```js
const PORT = 8000;
```

➡️ The port is like your server's "door number". 8000 is a common choice for local testing.

---

## 3️⃣ Create the Server (Now with Data & Headers!)

```js
const server = http.createServer(async (request, response) => {
  const destination = await GetDataFromDb();
  const parsedData = JSON.stringify(destination);
  if (request.url === "/api" && request.method === "GET") {
    response.setHeader("Content-type", "application/json");
    response.end(parsedData, "utf-8", () => console.log("response end cb fnc"));
  }
});
```

➡️ Now your server handler is `async` so you can use `await` for database/data fetching!
➡️ You check the request URL and method to serve different endpoints (like `/api`).
➡️ `setHeader` lets you send custom headers (here, telling the client it's JSON).
➡️ You send back real data from your own database file!
➡️ The callback in `end` runs after the response is sent.

---

## 4️⃣ Start Listening

```js
server.listen(PORT, () => console.log(`server running on port : ${PORT}`));
```

➡️ This tells your server to start listening for visitors on port 8000.
➡️ The callback logs a message so you know it's working!

---

## 🧑‍💻 How to Run

1. Open your terminal in VS Code.
2. Type: `node server.js` and hit Enter.
3. Visit [http://localhost:8000](http://localhost:8000) in your browser.
4. You should see: `hello from the server!`

---

## 💡 What Did You Learn (So Far)?

- How to import Node modules
- How to create and run a basic server
- How requests and responses work
- How to test your server locally
- How to use async/await in your server handler
- How to set response headers (like `Content-Type`)
- How to serve JSON data from your own file
- How to handle different endpoints (like `/api`)

---

### 🎉 Congrats! You just built your first Node.js server!

Keep experimenting and have fun! ➡️➡️➡️
