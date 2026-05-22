import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import csvParser from 'csv-parser';
import { Readable } from 'stream';

export const analyzeImage = async (fileBuffer, fileName) => {
  try {
    return {
      extractedText: 'Image analysis placeholder. OCR should be added with a dedicated image pipeline.',
      summary: `Image file "${fileName}" detected. Contains visual content ready for analysis.`,
      insights: [
        { title: 'Visual Content', description: 'Image contains visual data ready for analysis' },
      ],
      tags: ['image', 'visual', 'media'],
      category: 'Image',
      entities: [],
      keywords: ['visual', 'image', 'content'],
      confidenceScore: 85,
    };
  } catch (error) {
    throw error;
  }
};

export const analyzePDF = async (fileBuffer, fileName) => {
  try {
    const data = await pdfParse(fileBuffer);
    const text = data.text;
    const summary = generateSummary(text.substring(0, 500));
    const keywords = extractKeywords(text);

    return {
      extractedText: text.substring(0, 2000),
      summary,
      insights: [
        { title: 'Document Type', description: 'PDF document' },
        { title: 'Content Length', description: `${data.numpages} pages` },
      ],
      tags: ['pdf', 'document'],
      category: 'PDF Document',
      entities: extractEntities(text),
      keywords,
      confidenceScore: 90,
      metadata: { pageCount: data.numpages, sourceName: fileName },
    };
  } catch (error) {
    throw error;
  }
};

export const analyzeDoc = async (fileBuffer, fileName) => {
  try {
    const result = await mammoth.extractRawText({ buffer: fileBuffer });
    const text = result.value;
    const summary = generateSummary(text.substring(0, 500));
    const keywords = extractKeywords(text);

    return {
      extractedText: text.substring(0, 2000),
      summary,
      insights: [
        { title: 'Document Type', description: 'Word Document' },
        { title: 'Content Analysis', description: 'Document text successfully extracted' },
      ],
      tags: ['document', 'word'],
      category: 'Word Document',
      entities: extractEntities(text),
      keywords,
      confidenceScore: 88,
      metadata: { sourceName: fileName },
    };
  } catch (error) {
    throw error;
  }
};

export const analyzeText = async (fileBuffer, fileName) => {
  try {
    const text = fileBuffer.toString('utf-8');
    const summary = generateSummary(text.substring(0, 500));
    const keywords = extractKeywords(text);

    return {
      extractedText: text.substring(0, 2000),
      summary,
      insights: [
        { title: 'File Type', description: 'Plain text file' },
        { title: 'Content', description: `${text.split(/\s+/).filter(Boolean).length} words detected` },
      ],
      tags: ['text', 'plain-text'],
      category: 'Text Document',
      entities: extractEntities(text),
      keywords,
      confidenceScore: 85,
      metadata: { sourceName: fileName },
    };
  } catch (error) {
    throw error;
  }
};

export const analyzeJSON = async (fileBuffer, fileName) => {
  try {
    const jsonContent = fileBuffer.toString('utf-8');
    const data = JSON.parse(jsonContent);
    const topLevelKeys = Array.isArray(data) ? data.map((_, index) => String(index)) : Object.keys(data);
    const summary = `JSON structure with ${topLevelKeys.length} top-level properties`;

    return {
      extractedText: JSON.stringify(data, null, 2).substring(0, 2000),
      summary,
      insights: [
        { title: 'Schema Detection', description: `Found ${topLevelKeys.length} root properties` },
        { title: 'JSON Validation', description: 'Valid JSON structure' },
      ],
      tags: ['json', 'structured', 'data'],
      category: 'JSON Data',
      entities: topLevelKeys,
      keywords: topLevelKeys,
      confidenceScore: 95,
      metadata: { sourceName: fileName },
    };
  } catch (error) {
    throw error;
  }
};

export const analyzeCSV = async (fileBuffer, fileName) => {
  try {
    const rows = [];

    return await new Promise((resolve, reject) => {
      Readable.from(fileBuffer.toString('utf-8'))
        .pipe(csvParser())
        .on('data', (row) => {
          if (rows.length < 100) {
            rows.push(row);
          }
        })
        .on('end', () => {
          const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
          resolve({
            extractedText: JSON.stringify(rows.slice(0, 10), null, 2),
            summary: `CSV file with ${columns.length} columns and ${rows.length}+ sampled rows`,
            insights: [
              { title: 'Columns', description: columns.join(', ') || 'No columns detected' },
              { title: 'Rows', description: `${rows.length}+ data rows detected` },
            ],
            tags: ['csv', 'data', 'tabular'],
            category: 'CSV Data',
            entities: columns,
            keywords: columns,
            confidenceScore: 92,
            metadata: { sourceName: fileName },
          });
        })
        .on('error', reject);
    });
  } catch (error) {
    throw error;
  }
};

const generateSummary = (text) => {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  return sentences.slice(0, 2).join('').trim() || text.substring(0, 200);
};

const extractKeywords = (text) => {
  const words = text.toLowerCase().match(/\b\w{4,}\b/g) || [];
  const freq = {};
  words.forEach((word) => {
    freq[word] = (freq[word] || 0) + 1;
  });

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);
};

const extractEntities = (text) => {
  const namePattern = /(?:Mr\.|Mrs\.|Dr\.|Ms\.)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?/g;
  return (text.match(namePattern) || []).slice(0, 10);
};

export const detectFileType = (mimeType, fileName) => {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType === 'application/pdf') return 'pdf';
  if (mimeType === 'application/msword') return 'doc';
  if (mimeType.includes('wordprocessingml')) return 'docx';
  if (mimeType === 'text/plain') return 'txt';
  if (mimeType === 'application/json' || fileName.endsWith('.json')) return 'json';
  if (mimeType === 'text/csv' || fileName.endsWith('.csv')) return 'csv';
  return 'unknown';
};
