const redis = require('redis');

// Since we mapped Redis to 6380 in docker-compose for localhost
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6380';
const client = redis.createClient({
    url: REDIS_URL
});

client.on('error', (err) => console.error('Redis Client Error', err));

async function startNotificationService() {
    await client.connect();
    
    // Duplicate client for subscribing
    const subscriber = client.duplicate();
    await subscriber.connect();

    console.log('Notification Service is running and connected to Redis');

    await subscriber.subscribe('student_enrolled', (message) => {
        try {
            const data = JSON.parse(message);
            console.log('\n--- NEW EVENT: student_enrolled ---');
            console.log(`Sending email mock to Student ID: ${data.student_id}`);
            console.log(`Course Enrolled: ${data.course_title} (ID: ${data.course_id})`);
            console.log('--- Email sent successfully ---\n');
        } catch (error) {
            console.error('Failed to parse event message:', error);
        }
    });
}

startNotificationService();
