import express from 'express';
import { upload, verifyToken } from './middleware.js';
import {
  uploadFile,
  getHistory,
  getAnalysis,
  deleteAnalysis,
  getDashboardStats,
} from './analysis-controller.js';

const router = express.Router();

router.post('/upload', verifyToken, upload.single('file'), uploadFile);
router.get('/history', verifyToken, getHistory);
router.get('/stats', verifyToken, getDashboardStats);
router.get('/:id', verifyToken, getAnalysis);
router.delete('/:id', verifyToken, deleteAnalysis);

export default router;
