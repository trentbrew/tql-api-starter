import { readFile } from 'node:fs/promises';

const context = JSON.parse(await readFile('./public/context.jsonld', 'utf-8'));

export default async function handler(req: any, res: any) {
  const url = new URL(req.url || '/', `http://${req.headers.host}`);
  const accept = req.headers.accept || '';
  
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
  };
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200, headers);
    res.end();
    return;
  }
  
  // Serve context.jsonld
  if (url.pathname === '/context.jsonld' || url.pathname === '/') {
    if (accept.includes('application/ld+json') || accept.includes('application/json')) {
      res.writeHead(200, { ...headers, 'Content-Type': 'application/ld+json' });
      res.end(JSON.stringify(context));
      return;
    }
    
    // Simple HTML docs fallback
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Code HQ Vocabulary</title>
        <style>
          body { font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
          pre { background: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto; }
          .endpoint { background: #e8f5e9; padding: 10px; border-radius: 5px; margin: 10px 0; }
        </style>
      </head>
      <body>
        <h1>Code HQ Vocabulary</h1>
        <p>JSON-LD context for Code HQ task management system.</p>
        
        <div class="endpoint">
          <h3>JSON-LD Context</h3>
          <p><strong>Endpoint:</strong> <code>/context.jsonld</code></p>
          <p><strong>Accept header:</strong> <code>application/ld+json</code> or <code>application/json</code></p>
        </div>
        
        <h2>Usage Example</h2>
        <pre>{
  "@context": "https://codehq.turtle.tech/context.jsonld",
  "@graph": [
    {
      "@id": "task:123",
      "@type": "Task",
      "title": "Example Task",
      "status": "in-progress",
      "priority": "medium"
    }
  ]
}</pre>
        
        <h2>Entities</h2>
        <ul>
          <li><strong>Task:</strong> Represents a task with time tracking</li>
          <li><strong>Note:</strong> Represents a note or documentation</li>
        </ul>
        
        <h2>Properties</h2>
        <ul>
          <li><strong>title:</strong> Task/note title (string)</li>
          <li><strong>status:</strong> Task status (string: todo, in-progress, done, blocked)</li>
          <li><strong>priority:</strong> Task priority (string: low, medium, high)</li>
          <li><strong>estimatedHours:</strong> Estimated time (decimal)</li>
          <li><strong>actualHours:</strong> Actual time spent (decimal)</li>
          <li><strong>timeSessions:</strong> List of time tracking sessions</li>
          <li><strong>tags:</strong> Set of tags</li>
          <li><strong>createdAt:</strong> Creation timestamp (ISO 8601)</li>
          <li><strong>updatedAt:</strong> Last modification timestamp (ISO 8601)</li>
        </ul>
      </body>
      </html>
    `;
    
    res.writeHead(200, { ...headers, 'Content-Type': 'text/html' });
    res.end(html);
    return;
  }
  
  // 404 for other routes
  res.writeHead(404, headers);
  res.end('Not Found');
}

// Local development with Bun
if (typeof Bun !== 'undefined') {
  const server = Bun.serve({
    port: 3000,
    async fetch(req) {
      const url = new URL(req.url);
      const accept = req.headers.get('accept') || '';
      
      // CORS headers
      const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept',
      };
      
      if (req.method === 'OPTIONS') {
        return new Response(null, { headers });
      }
      
      // Serve context.jsonld
      if (url.pathname === '/context.jsonld' || url.pathname === '/') {
        if (accept.includes('application/ld+json') || accept.includes('application/json')) {
          return Response.json(context, { 
            headers: { ...headers, 'Content-Type': 'application/ld+json' }
          });
        }
        
        // Simple HTML docs fallback
        return new Response(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Code HQ Vocabulary</title>
            <style>
              body { font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
              pre { background: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto; }
              .endpoint { background: #e8f5e9; padding: 10px; border-radius: 5px; margin: 10px 0; }
            </style>
          </head>
          <body>
            <h1>Code HQ Vocabulary</h1>
            <p>JSON-LD context for Code HQ task management system.</p>
            
            <div class="endpoint">
              <h3>JSON-LD Context</h3>
              <p><strong>Endpoint:</strong> <code>/context.jsonld</code></p>
              <p><strong>Accept header:</strong> <code>application/ld+json</code> or <code>application/json</code></p>
            </div>
            
            <h2>Usage Example</h2>
            <pre>{
  "@context": "https://codehq.turtle.tech/context.jsonld",
  "@graph": [
    {
      "@id": "task:123",
      "@type": "Task",
      "title": "Example Task",
      "status": "in-progress",
      "priority": "medium"
    }
  ]
}</pre>
            
            <h2>Entities</h2>
            <ul>
              <li><strong>Task:</strong> Represents a task with time tracking</li>
              <li><strong>Note:</strong> Represents a note or documentation</li>
            </ul>
            
            <h2>Properties</h2>
            <ul>
              <li><strong>title:</strong> Task/note title (string)</li>
              <li><strong>status:</strong> Task status (string: todo, in-progress, done, blocked)</li>
              <li><strong>priority:</strong> Task priority (string: low, medium, high)</li>
              <li><strong>estimatedHours:</strong> Estimated time (decimal)</li>
              <li><strong>actualHours:</strong> Actual time spent (decimal)</li>
              <li><strong>timeSessions:</strong> List of time tracking sessions</li>
              <li><strong>tags:</strong> Set of tags</li>
              <li><strong>createdAt:</strong> Creation timestamp (ISO 8601)</li>
              <li><strong>updatedAt:</strong> Last modification timestamp (ISO 8601)</li>
            </ul>
          </body>
          </html>
        `, { 
          headers: { ...headers, 'Content-Type': 'text/html' }
        });
      }
      
      // 404 for other routes
      return new Response('Not Found', { 
        status: 404,
        headers
      });
    },
  });

  console.log(`🚀 Schema server running on http://localhost:${server.port}`);
  console.log(`📋 Context available at: http://localhost:${server.port}/context.jsonld`);
}