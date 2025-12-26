const fastify = require('fastify')({ logger: true });

fastify.get('/health', async () => {
  return { status: 'ok' };
});

fastify.get('/time', async () => {
  return { time: new Date().toISOString() };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log('Server running at http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
