const { getAirportByIata, getAirportByIcao, searchByName, findNearbyAirports } =
  (await import("airport-data-js")).default;

import express from "express";
const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));
//root route
app.get("/", async (req, res) => {
  let url =
    "https://api.aviationstack.com/v1/flights?access_key=486987f75044c77dcf0c91de570aab5d";
  let response = await fetch(url);
  let data = await response.json();
  console.log(data);
  let randomFlight = data.data[Math.floor(Math.random() * data.data.length)];
  res.render("home.ejs", { randomFlight });
});

//nearbyAirport route
app.get("/findNearbyAirports", async (req, res) => {
  let nearAirports = await findNearbyAirports(36.6519, -121.7985, 100);
  console.log(nearAirports);
  res.render("findNearbyAirports.ejs", { nearAirports });
});
//search by airport name
app.get("/searchByAirportName", async (req, res) => {
  console.log(req);
  let airport_Name = req.query.airportName;

  let airportName = await searchByName(airport_Name);
  console.log(airportName);
  res.render("results.ejs", { airportName });
});
//Search By name
app.get("/searchByName", async (req, res) => {
  let airportName = await searchByName("Monterey");
  console.log(airportName);
  res.render("searchByName.ejs", { airportName });
});

app.listen(3000, () => {
  console.log("server started");
});
