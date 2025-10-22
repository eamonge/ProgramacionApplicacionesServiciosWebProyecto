const mongoose = require("mongoose");

const treatmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
    required: true,
  },
  medicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true,
  },
  type_dose: { sype: String, require: true },
  startDate: { type: Date, require: true },
  endDate: { type: Date, require: true },
  startHour: { type: String, require: true },
  quantity_per_dose: { type: Number, require: true }, //Cantidad de pastillas
  priority: { type: Number, require: true },
  day_week: { type: String }, // Cuando sea de uso semanal.
  //   hour: { type: String }, //Cuando sea cada determinadas horas (4 horas, 6 horas, etc)
  interval_hour: { type: String }, //Cuando sea cada determinadas horas (4 horas, 6 horas, etc),
  dose_quantity: { type: Number }, //Campo calculado segun el tipo de tratamiento (semanal, diario o por hota)
});

module.exports = mongoose.model("Treatment", treatmentSchema, "Treatment");
