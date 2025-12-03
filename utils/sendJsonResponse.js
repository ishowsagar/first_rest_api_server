export const sendJSONResponse = (res, statusCode, data) => {
  res.setHeader("Content-Type", "application/json");
  // ! allow access to any/all (*) domain
  res.setHeader("Access-Control-Allow-Origin", "*");
  // ! allow access to who access through GET methof
  res.setHeader("Access-Control-Allow-Methods", "GET");
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
};
