import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, Share2, Trash2, ArrowLeft } from 'lucide-react';

const AnalysisViewer = ({ analysis, onBack, onDelete }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (!analysis) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-slate-400">No analysis data</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-8"
    >
      {/* Header */}
      <div className="glass p-6 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-slate-400 hover:text-slate-200">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h2 className="text-2xl font-bold">{analysis.fileName}</h2>
              <p className="text-slate-400 text-sm">
                {new Date(analysis.createdAt).toLocaleDateString()} • {analysis.fileType.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition"
              title="Copy summary"
            >
              <Copy size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition"
              title="Download"
            >
              <Download size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onDelete}
              className="p-2 bg-red-700/30 rounded-lg hover:bg-red-700/50 transition"
              title="Delete"
            >
              <Trash2 size={20} />
            </motion.button>
          </div>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-600">
          <div>
            <p className="text-slate-400 text-sm">Confidence</p>
            <p className="text-lg font-semibold text-blue-400">{analysis.confidenceScore}%</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">File Size</p>
            <p className="text-lg font-semibold">{(analysis.metadata.fileSize / 1024).toFixed(2)} KB</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Processing</p>
            <p className="text-lg font-semibold">{analysis.metadata.processingTime}ms</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Category</p>
            <p className="text-lg font-semibold text-purple-400">{analysis.category}</p>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      {analysis.aiSummary && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold gradient-text">AI Summary</h3>
            <button
              onClick={() => copyToClipboard(analysis.aiSummary)}
              className="text-slate-400 hover:text-slate-200"
            >
              <Copy size={18} />
            </button>
          </div>
          <p className="text-slate-200 leading-relaxed">{analysis.aiSummary}</p>
        </motion.div>
      )}

      {/* Insights */}
      {analysis.insights && analysis.insights.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 rounded-xl"
        >
          <h3 className="text-lg font-semibold gradient-text mb-4">Key Insights</h3>
          <div className="space-y-3">
            {analysis.insights.map((insight, idx) => (
              <div key={idx} className="p-3 bg-slate-700/30 rounded-lg">
                <p className="font-semibold text-blue-400">{insight.title}</p>
                <p className="text-slate-300 text-sm mt-1">{insight.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Tags & Keywords */}
      <div className="grid md:grid-cols-2 gap-6">
        {analysis.tags && analysis.tags.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass p-6 rounded-xl"
          >
            <h3 className="font-semibold mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {analysis.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {analysis.keywords && analysis.keywords.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass p-6 rounded-xl"
          >
            <h3 className="font-semibold mb-4">Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {analysis.keywords.map((keyword, idx) => (
                <span key={idx} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                  {keyword}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Extracted Text */}
      {analysis.extractedText && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Extracted Text</h3>
            <button onClick={() => copyToClipboard(analysis.extractedText)} className="text-slate-400 hover:text-slate-200">
              <Copy size={18} />
            </button>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-lg max-h-64 overflow-y-auto text-sm text-slate-300 font-mono">
            {analysis.extractedText.substring(0, 1000)}...
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default AnalysisViewer;
