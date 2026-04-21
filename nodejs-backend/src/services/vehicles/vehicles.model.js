
    module.exports = function (app) {
        const modelName = "vehicles";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            customerId: { type: Number, comment: "Customer ID, p_number, false, true, true, true, true, true, true, , , , ," },
make: { type:  String , comment: "Make, p, false, true, true, true, true, true, true, , , , ," },
model: { type:  String , comment: "Model, p, false, true, true, true, true, true, true, , , , ," },
year: { type: Number, comment: "Year, p_number, false, true, true, true, true, true, true, , , , ," },
licensePlate: { type:  String , comment: "License Plate, p, false, true, true, true, true, true, true, , , , ," },
vin: { type:  String , comment: "VIN, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };