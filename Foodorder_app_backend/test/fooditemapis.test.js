const chai = require("chai");
const request = require("supertest");

const expect = chai.expect;
const { app } = require("../server");
const FooditemModel = require("../app/models/fooditemModel");
const CategoryModel = require("../app/models/categoryModel");
const CuisineModel = require("../app/models/cuisineModel");

const originalConsoleLog = console.log;
const originalConsoleError = console.error;

describe("Fooditem APIs Tests", function () {
  var sessionToken;
  var category;
  var cuisine;
  var testFooditem;
  before(async () => {
    console.log = function () {};
    console.error = function () {};

    FooditemModel.deleteMany();

    let credentials = {
      username: "testuser",
      password: "testpassword",
    };

    const res = await request(app).post("/api/v1/users/login").send(credentials);

    sessionToken = res.body.data.sessionToken;
    console.log("Token Generated", sessionToken);

    category = await CategoryModel.findOne({ isActive: true });
    cuisine = await CuisineModel.findOne({isActive: true});
  });

  after(async () => {
    console.log = originalConsoleLog;
    console.error = originalConsoleError;
  });

  describe("POST /api/v1/fooditems/", () => {
    it("should add a new fooditem", async () => {
      /* COMPLETE TASK 1.a HERE */
    });

    it("should return 401 incase token is not provided in request", async () => {
      /* COMPLETE TASK 1.b HERE */
    });
  });
  describe("GET /api/v1/fooditems", () => {
    it("should return 200 OK with fooditems", async function () {
      /* COMPLETE TASK 1.c HERE */
    });
  });
});
