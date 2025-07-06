const chai = require("chai");
const request = require("supertest");

const expect = chai.expect;
const { app, start, stop } = require("../server");
const FooditemModel = require("../app/models/fooditemModel");
const CategoryModel = require("../app/models/categoryModel");
const CuisineModel = require("../app/models/cuisineModel");
const UserModel = require("../app/models/userModel");
const UserSessionModel = require("../app/models/userSessionModel");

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

    await FooditemModel.deleteMany();
    await CategoryModel.deleteMany();
    await CuisineModel.deleteMany();
    await UserModel.deleteMany();
    await UserSessionModel.deleteMany();

    category = await CategoryModel.create({ name: "Test Category", description: "Test Description", image: "test_category.jpg" });
    cuisine = await CuisineModel.create({ name: "Test Cuisine", description: "Test Description", image: "test_cuisine.jpg" });

    const testUser = {
      username: "testuser",
      fullname: "Test User",
      email: "test@example.com",
      password: "testpassword",
      isAdmin: true,
    };

    await request(app).post("/api/v1/users/").send(testUser);

    let credentials = {
      username: "testuser",
      password: "testpassword",
    };

    const res = await request(app).post("/api/v1/users/login").send(credentials);

    sessionToken = res.body.data.sessionToken;
    console.log("Token Generated", sessionToken);
  });

  after(async () => {
    console.log = originalConsoleLog;
    console.error = originalConsoleError;
    await stop();
  });

  describe("POST /api/v1/fooditems/", () => {
    it("should add a new fooditem", async () => {

      const newFooditem = {
        name: "Test Fooditem",
        description: "A delicious test fooditem",
        price: 10.99,
        image: "test_image.jpg",
        categoryId: category._id,
        cuisineId: cuisine._id,
        isVeg: true,
      };

      const res = await request(app)
        .post("/api/v1/fooditems/")
        .set("Authorization", `Bearer ${sessionToken}`)
        .send(newFooditem);

      expect(res.statusCode).to.equal(201);
      expect(res.body).to.be.an("object");
      expect(res.body.data).to.have.property("name", newFooditem.name);
      testFooditem = res.body.data;
    
    });

    it("should return 401 incase token is not provided in request", async () => {

      const newFooditem = {
        name: "Unauthorized Fooditem",
        description: "This should fail",
        price: 5.00,
        image: "unauthorized.jpg",
        categoryId: category._id,
        cuisineId: cuisine._id,
      };

      const res = await request(app)
        .post("/api/v1/fooditems/")
        .send(newFooditem);

      expect(res.statusCode).to.equal(401);
    
    });
  });
  describe("GET /api/v1/fooditems", () => {
    it("should return 200 OK with fooditems", async function () {

      const res = await request(app).get("/api/v1/fooditems");

      expect(res.statusCode).to.equal(200);
      expect(res.body).to.be.an("object");
      expect(res.body.data).to.be.an("array");
      expect(res.body.data.length).to.be.at.least(1);
    
    });
  });
});
