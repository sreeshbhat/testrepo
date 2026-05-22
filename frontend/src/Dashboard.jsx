import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, FileStack, Zap, Upload } from 'lucide-react';

const Dashboard = ({ stats }) => {
  const fileTypeColors = ['#0ea5e9', '#ec4899', '#f97316', '#10b981', '#8b5cf6', '#f59e0b'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <p className="text-sm text-slate-400">Upload documents from the analyzer page.</p>
        </div>
        <Link
          to="/analyzer"
          className="btn-primary inline-flex items-center justify-center gap-2"
        >
          <Upload size={18} />
          <span>Upload File</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">Total Analyzed</p>
              <p className="text-4xl font-bold gradient-text">{stats?.totalAnalyzed || 0}</p>
            </div>
            <FileStack className="text-blue-400" size={40} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">Avg Confidence</p>
              <p className="text-4xl font-bold gradient-text">{stats?.avgConfidence?.toFixed(0) || 0}%</p>
            </div>
            <Zap className="text-yellow-400" size={40} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">File Types</p>
              <p className="text-4xl font-bold gradient-text">{stats?.fileDistribution?.length || 0}</p>
            </div>
            <TrendingUp className="text-green-400" size={40} />
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* File Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-xl"
        >
          <h3 className="font-semibold mb-4">File Distribution</h3>
          {stats?.fileDistribution && stats.fileDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.fileDistribution}
                  dataKey="count"
                  nameKey="_id"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {stats.fileDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={fileTypeColors[index % fileTypeColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-slate-400 text-center py-8">No data available</p>
          )}
        </motion.div>

        {/* Confidence Score Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-xl"
        >
          <h3 className="font-semibold mb-4">Recent Analyses</h3>
          {stats?.recentAnalyses && stats.recentAnalyses.length > 0 ? (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {stats.recentAnalyses.map((analysis, idx) => (
                <div key={idx} className="p-3 bg-slate-700/30 rounded-lg text-sm">
                  <p className="font-medium truncate">{analysis.fileName}</p>
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>{analysis.fileType}</span>
                    <span>{analysis.confidenceScore}%</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-center py-8">No analyses yet</p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
