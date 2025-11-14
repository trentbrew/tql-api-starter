# Code HQ Schema Server

JSON-LD vocabulary server for Code HQ task management system.

## Development

```bash
bun run dev
```

Server runs on `http://localhost:3000`

## Endpoints

### JSON-LD Context
- **URL:** `/context.jsonld`
- **Accept:** `application/ld+json` or `application/json`
- **Example:** `curl -H "Accept: application/ld+json" http://localhost:3000/context.jsonld`

### HTML Documentation
- **URL:** `/` (or any path with browser Accept header)
- **Accept:** `text/html`

## Deployment

Deploy to Vercel:

```bash
vercel --prod
```

The schema will be available at `https://codehq.turtle.tech/context.jsonld`

## Usage in Code HQ

Update your `graph.jsonld` files to reference the hosted context:

```json
{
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
}
```

## Vocabulary

### Entities
- **Task:** Represents a task with time tracking
- **Note:** Represents a note or documentation

### Properties
- **title:** Task/note title (string)
- **status:** Task status (string: todo, in-progress, done, blocked)
- **priority:** Task priority (string: low, medium, high)
- **estimatedHours:** Estimated time (decimal)
- **actualHours:** Actual time spent (decimal)
- **timeSessions:** List of time tracking sessions
- **tags:** Set of tags
- **createdAt:** Creation timestamp (ISO 8601)
- **updatedAt:** Last modification timestamp (ISO 8601)
