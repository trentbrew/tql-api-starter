import { readFile } from 'node:fs/promises';
import path from 'node:path';

const contextPath = path.join(process.cwd(), 'public', 'context.jsonld');

export default async function handler(req: any, res: any) {
  try {
    const contextData = await readFile(contextPath, 'utf-8');
    const context = JSON.parse(contextData);
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Content-Type', 'application/ld+json');
    res.end(JSON.stringify(context));
  } catch (error) {
    res.statusCode = 500;
    res.end('Error loading context');
  }
}
