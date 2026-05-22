import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

const analysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileName: { type: String, required: true },
    fileType: { type: String, enum: ['image', 'pdf', 'doc', 'docx', 'txt', 'json', 'csv'], required: true },
    filePath: { type: String, default: null },
    extractedText: { type: String, default: '' },
    aiSummary: { type: String, default: '' },
    insights: [{ title: String, description: String }],
    tags: [String],
    category: String,
    entities: [String],
    keywords: [String],
    confidenceScore: { type: Number, min: 0, max: 100, default: 75 },
    metadata: {
      fileSize: Number,
      uploadTime: Date,
      processingTime: Number,
      language: String,
      originalMimeType: String,
      sourceName: String,
      pageCount: Number,
    },
    recommendations: [String],
    status: { type: String, enum: ['pending', 'processing', 'completed', 'failed'], default: 'completed' },
  },
  { timestamps: true }
);

const Analysis = mongoose.model('Analysis', analysisSchema);

export { User, Analysis };
