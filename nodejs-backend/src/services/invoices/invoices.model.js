
    module.exports = function (app) {
        const modelName = "invoices";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            customerId: { type: Number, comment: "Customer ID, p_number, false, true, true, true, true, true, true, , , , ," },
vehicleId: { type: Number, comment: "Vehicle ID, p_number, false, true, true, true, true, true, true, , , , ," },
serviceDate: { type: Number, comment: "Service Date, p_number, false, true, true, true, true, true, true, , , , ," },
totalAmount: { type: Number, comment: "Total Amount, p_number, false, true, true, true, true, true, true, , , , ," },
paymentStatus: { type:  String , comment: "Payment Status, p, false, true, true, true, true, true, true, , , , ," },
paymentMethod: { type:  String , comment: "Payment Method, p, false, true, true, true, true, true, true, , , , ," },
notes: { type:  String , comment: "Notes, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };