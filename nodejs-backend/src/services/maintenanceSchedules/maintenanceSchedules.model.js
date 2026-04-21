
    module.exports = function (app) {
        const modelName = "maintenance_schedules";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            vehicleId: { type: Number, comment: "Vehicle ID, p_number, false, true, true, true, true, true, true, , , , ," },
serviceId: { type: Number, comment: "Service ID, p_number, false, true, true, true, true, true, true, , , , ," },
nextServiceDate: { type: Number, comment: "Next Service Date, p_number, false, true, true, true, true, true, true, , , , ," },
notes: { type:  String , comment: "Notes, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };