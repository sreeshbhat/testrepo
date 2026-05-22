import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';

const UploadComponent = ({ onUpload, loading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFiles = (fileList) => {
    const newFiles = Array.from(fileList).map(file => ({
      id: Math.random(),
      file,
      name: file.name,
      size: (file.size / (1024 * 1024)).toFixed(2),
      type: file.type,
      status: 'ready', // ready, uploading, completed, error
    }));
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleUpload = async (file) => {
    setUploadProgress(0);
    try {
      await onUpload(file.file);
      file.status = 'completed';
    } catch (error) {
      file.status = 'error';
    }
    setUploadProgress(0);
  };

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Drag and drop area */}
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`glass p-12 rounded-2xl cursor-pointer border-2 border-dashed transition ${
          dragActive
            ? 'border-blue-500 bg-blue-500/20'
            : 'border-slate-600 hover:border-blue-400'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
          accept=".pdf,.doc,.docx,.txt,.json,.csv,.png,.jpg,.jpeg"
        />

        <div className="text-center">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-4"
          >
            <Upload className="mx-auto text-blue-400" size={48} />
          </motion.div>
          <h3 className="text-xl font-semibold mb-2">Drag and drop files here</h3>
          <p className="text-slate-400 mb-4">or click to browse</p>
          <p className="text-sm text-slate-500">
            Supported: PDF, DOC, DOCX, TXT, JSON, CSV, PNG, JPG
          </p>
        </div>
      </motion.div>

      {/* File list */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3"
          >
            <h3 className="font-semibold text-slate-100">Ready to upload:</h3>
            {files.map(file => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass p-4 rounded-lg flex items-center justify-between"
              >
                <div className="flex items-center gap-3 flex-1">
                  <FileText className="text-blue-400" size={24} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{file.name}</p>
                    <p className="text-sm text-slate-400">{file.size} MB</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {file.status === 'completed' && (
                    <CheckCircle className="text-green-400" size={20} />
                  )}
                  {file.status === 'error' && (
                    <AlertCircle className="text-red-400" size={20} />
                  )}
                  {file.status === 'uploading' && (
                    <div className="w-6 h-6 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                  )}

                  {file.status === 'ready' && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleUpload(file)}
                      disabled={loading}
                      className="btn-primary text-sm py-1 px-3"
                    >
                      Upload
                    </motion.button>
                  )}

                  <button
                    onClick={() => removeFile(file.id)}
                    className="text-slate-400 hover:text-red-400"
                  >
                    <X size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UploadComponent;
