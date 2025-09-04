const mongoose = require('mongoose');
const timestamps = require('mongoose-timestamps');
const Schema = mongoose.Schema;

const studentSchema = new Schema({
    fullName: { type: String, },
    email: { type: String },
    password: { type: String },
    createdAt: Date,
    updatedAt: Date

})
studentSchema.plugin(timestamps, { index: true });
module.exports = mongoose.model('student',studentSchema);