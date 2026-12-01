import mongoose from 'mongoose';

const adminContentSchema = new mongoose.Schema({
  type: { type: String, required: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true }
});

adminContentSchema.index({ type: 1, _id: -1 });

const AdminContent = mongoose.model('AdminContent', adminContentSchema);

export default AdminContent;
