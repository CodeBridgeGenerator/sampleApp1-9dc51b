
    module.exports = function (app) {
        const modelName = "customers";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            firstName: { type:  String , comment: "First Name, p, false, true, true, true, true, true, true, , , , ," },
lastName: { type:  String , comment: "Last Name, p, false, true, true, true, true, true, true, , , , ," },
email: { type:  String , comment: "Email, p, false, true, true, true, true, true, true, , , , ," },
phoneNumber: { type:  String , comment: "Phone Number, p, false, true, true, true, true, true, true, , , , ," },
address: { type:  String , comment: "Address, p, false, true, true, true, true, true, true, , , , ," },
joinDate: { type: Number, comment: "Join Date, p_number, false, true, true, true, true, true, true, , , , ," },
loyaltyPoints: { type: Number, comment: "Loyalty Points, p_number, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };