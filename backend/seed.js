require('dotenv').config();
const fs = require('fs');
const neo4j = require('neo4j-driver');

async function seed() {
  console.log('Connecting to Neo4j...');
  const driver = neo4j.driver(
    process.env.NEO4J_URI,
    neo4j.auth.basic(process.env.NEO4J_USER, process.env.NEO4J_PASSWORD)
  );
  
  const session = driver.session();
  try {
    const cypher = fs.readFileSync('neo4j_seed.cypher', 'utf8');
    // Split queries by semicolon to execute them one by one if needed, 
    // but Neo4j JS driver can't run multiple statements separated by ';' in one transaction.
    // Let's split them manually.
    const statements = cypher.split(';').filter(s => s.trim().length > 0);
    
    for (const statement of statements) {
      await session.run(statement);
    }
    console.log('Database seeded successfully!');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();
