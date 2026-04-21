const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("models service", async () => {
  let thisService;
  let modelCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("models");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (models)");
  });

  describe("#create", () => {
    const options = {"name":"new value"};

    beforeEach(async () => {
      modelCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new model", () => {
      assert.strictEqual(modelCreated.name, options.name);
    });
  });

  describe("#get", () => {
    it("should retrieve a model by ID", async () => {
      const retrieved = await thisService.Model.findById(modelCreated._id);
      assert.strictEqual(retrieved._id.toString(), modelCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value"};

    it("should update an existing model ", async () => {
      const modelUpdated = await thisService.Model.findByIdAndUpdate(
        modelCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(modelUpdated.name, options.name);
    });
  });

  describe("#delete", async () => {
    it("should delete a model", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const modelDeleted = await thisService.Model.findByIdAndDelete(modelCreated._id);
      assert.strictEqual(modelDeleted._id.toString(), modelCreated._id.toString());
    });
  });
});