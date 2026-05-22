import app from './app.js';
import { connectToDatabase } from './db.js';

if (process.env.LANGCHAIN_TRACING_V2 === 'true') {
  console.log('LangSmith monitoring enabled');
}

const PORT = process.env.PORT || 5000;

connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`API: http://localhost:${PORT}/api`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  });
