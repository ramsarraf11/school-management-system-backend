// import fs from 'fs';
// import path from 'path';
// import { initializeDB } from '../config/database';
// import Organization from '../models/organization.model';
// import User from '../models/user.model';

// export const onboard = async () => {
//   await initializeDB();

//   const filePath = path.join(__dirname, 'schools.json');
//   const schools: { school: string; username: string }[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

//   for (const entry of schools) {
//     const { school, username } = entry;

//     try {
//       // Create Organization
//       const org = await Organization.create({
//         name: school,
//         username,
//       });

//       // Create Admin User
//       await User.create({
//         name: school,
//         username,
//         password: '12345', // Replace with hash if needed
//         roleId: 2,
//         organizationId: org.id,
//       });

//       console.log(`✅ Onboarded: ${school}`);
//     } catch (error) {
//       console.error(`❌ Failed: ${school} - ${error}`);
//     }
//   }

//   console.log('🎉 All done');
// };

// onboard()