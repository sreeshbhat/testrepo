import mongoose from 'mongoose';
import { Analysis } from './models.js';
import {
  analyzeImage,
  analyzePDF,
  analyzeDoc,
  analyzeText,
  analyzeJSON,
  analyzeCSV,
  detectFileType,
} from './analyzers.js';

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const fileType = detectFileType(req.file.mimetype, req.file.originalname);
    const fileName = req.file.originalname;
    const fileSize = req.file.size;
    const fileBuffer = req.file.buffer;

    let analysisResult;
    const startTime = Date.now();

    if (fileType === 'image') {
      analysisResult = await analyzeImage(fileBuffer, fileName);
    } else if (fileType === 'pdf') {
      analysisResult = await analyzePDF(fileBuffer, fileName);
    } else if (fileType === 'doc' || fileType === 'docx') {
      analysisResult = await analyzeDoc(fileBuffer, fileName);
    } else if (fileType === 'txt') {
      analysisResult = await analyzeText(fileBuffer, fileName);
    } else if (fileType === 'json') {
      analysisResult = await analyzeJSON(fileBuffer, fileName);
    } else if (fileType === 'csv') {
      analysisResult = await analyzeCSV(fileBuffer, fileName);
    } else {
      return res.status(400).json({ success: false, message: 'Unsupported file type' });
    }

    const processingTime = Date.now() - startTime;

    const analysis = new Analysis({
      userId: req.userId,
      fileName,
      fileType,
      extractedText: analysisResult.extractedText,
      aiSummary: analysisResult.summary,
      insights: analysisResult.insights,
      tags: analysisResult.tags,
      category: analysisResult.category,
      entities: analysisResult.entities,
      keywords: analysisResult.keywords,
      confidenceScore: analysisResult.confidenceScore,
      metadata: {
        fileSize,
        uploadTime: new Date(),
        processingTime,
        originalMimeType: req.file.mimetype,
        ...analysisResult.metadata,
      },
      recommendations: [
        'Review extracted keywords for relevance',
        'Cross-reference entities with external databases',
        'Consider additional manual review for critical documents',
      ],
      status: 'completed',
    });

    await analysis.save();

    res.json({
      success: true,
      data: analysis,
      message: 'File analyzed successfully',
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getHistory = async (req, res) => {
  try {
    const analyses = await Analysis.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, data: analyses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findById(req.params.id);

    if (!analysis || analysis.userId.toString() !== req.userId) {
      return res.status(404).json({ success: false, message: 'Analysis not found' });
    }

    res.json({ success: true, data: analysis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findById(req.params.id);

    if (!analysis || analysis.userId.toString() !== req.userId) {
      return res.status(404).json({ success: false, message: 'Analysis not found' });
    }

    await Analysis.deleteOne({ _id: req.params.id });

    res.json({ success: true, message: 'Analysis deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const total = await Analysis.countDocuments({ userId: req.userId });
    const userObjectId = new mongoose.Types.ObjectId(req.userId);
    const fileTypes = await Analysis.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: '$fileType', count: { $sum: 1 } } },
    ]);

    const avgConfidence = await Analysis.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, avg: { $avg: '$confidenceScore' } } },
    ]);

    res.json({
      success: true,
      data: {
        totalAnalyzed: total,
        fileDistribution: fileTypes,
        avgConfidence: avgConfidence[0]?.avg || 0,
        recentAnalyses: await Analysis.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(5),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
