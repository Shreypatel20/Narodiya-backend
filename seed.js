// Run this once with "npm run seed" after setting up your .env file.
// It creates your admin login (if it doesn't already exist) and adds your
// three starting machines to the database (if the collection is empty).
require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const Equipment = require('./models/Equipment');

async function seed() {
  await connectDB();

  // --- Admin account ---
  const existingAdmin = await Admin.findOne({ username: process.env.ADMIN_USERNAME });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await Admin.create({ username: process.env.ADMIN_USERNAME, passwordHash });
    console.log(`Admin user "${process.env.ADMIN_USERNAME}" created.`);
  } else {
    console.log(`Admin user "${process.env.ADMIN_USERNAME}" already exists — skipped.`);
  }

  // --- Starting equipment ---
  const equipmentCount = await Equipment.countDocuments();
  if (equipmentCount === 0) {
    await Equipment.insertMany([
      {
        code: 'UNIT / 01',
        name: 'JCB Backhoe Loader',
        description: 'Excavation, loading, trenching, and site clearing. Our most requested machine.',
        specs: [
          { label: 'Dig depth', value: 'Update spec' },
          { label: 'Bucket capacity', value: 'Update spec' },
          { label: 'Operator', value: 'Included' }
        ],
        status: 'AVAILABLE',
        displayOrder: 1
      },
      {
        code: 'UNIT / 02',
        name: 'Mobile Crane',
        description: 'Lifting and material placement for building, structural, and industrial jobs.',
        specs: [
          { label: 'Lift capacity', value: 'Update spec' },
          { label: 'Boom reach', value: 'Update spec' },
          { label: 'Operator', value: 'Included' }
        ],
        status: 'AVAILABLE',
        displayOrder: 2
      },
      {
        code: 'UNIT / 03',
        name: 'Backhoe',
        description: 'Digging, grading, and utility work for small to mid-size sites.',
        specs: [
          { label: 'Dig depth', value: 'Update spec' },
          { label: 'Bucket capacity', value: 'Update spec' },
          { label: 'Operator', value: 'Included' }
        ],
        status: 'AVAILABLE',
        displayOrder: 3
      }
    ]);
    console.log('Starting equipment added.');
  } else {
    console.log('Equipment collection already has data — skipped.');
  }

  console.log('Seeding complete.');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
