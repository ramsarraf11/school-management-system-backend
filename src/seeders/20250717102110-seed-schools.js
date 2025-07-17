'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  up: async ({ context }) => {
    const { Organization, User, Role } = context.sequelize.models;

    const schoolAdminRole = await Role.findOne({ where: { roleName: 'School Admin' } });
    if (!schoolAdminRole) throw new Error('School Admin role not found');

    const schools = [
      { school: 'PARVATI PUBLIC SCHOOL', username: 'parvati123' },
      { school: 'KULVANTI ENGLISH ACADEMY', username: 'kulvantiacademy' },
      { school: 'B.H.S. PUBLIC SCHOOL', username: 'bhsschool' },
      { school: 'S. P. INTERNATIONAL SCHOOL', username: 'spinternationalschool' },
      { school: 'R.R. MISSION COLLAGE', username: 'rrmission' },
      { school: 'DR. S.S CONVENT', username: 'drssconvent' },
      { school: 'ADARSH SIKSHA NIKETAN KERAKAT', username: 'adarshkerakat' },
      { school: 'J.D. CHILDREN SCHOOL', username: 'jdschool' },
      { school: 'BSS INTERNATIONAL SCHOOL', username: 'bssschool' },
      { school: 'SKRC VIDDALAY THANAGADDI', username: 'skrcvidyalay' },
      { school: 'SHRI C.D. PUBLIC SCHOOL', username: 'shricdschool' },
      { school: 'MAA MALTI HIGH SCHOOL', username: 'maamaltischool' },
      { school: 'B.V.M. ENGLISH SCHOOL', username: 'bvmenglish' },
      { school: 'CHANDRAWATI REVIER VALLY INTERNATIONAL SCHOOL', username: 'chandrawatischool' },
      { school: 'SARJU DEI INTER COLLAGE', username: 'sarjudeicollege' },
    ];

    const password = '123456';
    const hashedPassword = await bcrypt.hash(password, 10);

    for (const s of schools) {
      const org = await Organization.create({
        orgName: s.school,
        code: s.username.toUpperCase(), // assuming this is a unique code
        email: `${s.username}@school.in`,
        phone: '9999999999',
        address: 'N/A',
        city: 'N/A',
        state: 'N/A',
        pincode: '000000',
        country: 'India',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await User.create({
        name: `${s.school} Admin`,
        username: s.username,
        email: `${s.username}@school.in`,
        password: password,
        is_active: true,
        roleId: schoolAdminRole.id,
        organizationId: org.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      console.log(`✅ Seeded ${s.school} with username "${s.username}"`);
    }
  },

  down: async ({ context }) => {
    const { Organization, User } = context.sequelize.models;

    const usernames = [
      'parvati123',
      'kulvantiacademy',
      'bhsschool',
      'spinternationalschool',
      'rrmission',
      'drssconvent',
      'adarshkerakat',
      'jdschool',
      'bssschool',
      'skrcvidyalay',
      'shricdschool',
      'maamaltischool',
      'bvmenglish',
      'chandrawatischool',
      'sarjudeicollege'
    ];

    await User.destroy({
      where: { username: usernames },
    });

    await Organization.destroy({
      where: {
        code: usernames.map(u => u.toUpperCase())
      },
    });

    console.log('❌ Deleted all seeded schools and admins.');
  },
};
