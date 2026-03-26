import { Hono } from 'hono';

const app = new Hono();

app.get('/', (context) => {
  return context.json({ message: 'Hello from API' });
});

export default app;
