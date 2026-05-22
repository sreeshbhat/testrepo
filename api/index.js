import app from '../backend/app.js';
import { connectToDatabase } from '../backend/db.js';

export default async function handler(req, res) {
  await connectToDatabase();
  return app(req, res);
}
