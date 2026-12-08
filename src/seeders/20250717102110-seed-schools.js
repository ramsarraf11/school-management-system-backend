'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  up: async ({ context }) => {
    const { Organization, User, Role } = context.sequelize.models;

    const schoolAdminRole = await Role.findOne({ where: { RoleName: 'School Admin' } });
    if (!schoolAdminRole) throw new Error('School Admin role not found');

    const schools = [
      { school: 'PARVATI PUBLIC SCHOOL', Username: 'parvati123' },
      { school: 'KULVANTI ENGLISH ACADEMY', Username: 'kulvantiacademy' },
      { school: 'B.H.S. PUBLIC SCHOOL', Username: 'bhsschool' },
      { school: 'S. P. INTERNATIONAL SCHOOL', Username: 'spinternationalschool' },
      { school: 'R.R. MISSION COLLAGE', Username: 'rrmission' },
      { school: 'DR. S.S CONVENT', Username: 'drssconvent' },
      { school: 'ADARSH SIKSHA NIKETAN KERAKAT', Username: 'adarshkerakat' },
      { school: 'J.D. CHILDREN SCHOOL', Username: 'jdschool' },
      { school: 'BSS INTERNATIONAL SCHOOL', Username: 'bssschool' },
      { school: 'SKRC VIDDALAY THANAGADDI', Username: 'skrcvidyalay' },
      { school: 'SHRI C.D. PUBLIC SCHOOL', Username: 'shricdschool' },
      { school: 'MAA MALTI HIGH SCHOOL', Username: 'maamaltischool' },
      { school: 'B.V.M. ENGLISH SCHOOL', Username: 'bvmenglish' },
      { school: 'CHANDRAWATI REVIER VALLY INTERNATIONAL SCHOOL', Username: 'chandrawatischool' },
      { school: 'SARJU DEI INTER COLLAGE', Username: 'sarjudeicollege' },
    ];

    const password = '123456';
    const hashedPassword = await bcrypt.hash(password, 10);

    for (const s of schools) {
      const org = await Organization.create({
        OrgName: s.school,
        code: s.Username.toUpperCase(), // assuming this is a unique code
        Email: `${s.Username}@school.in`,
        Phone: '9999999999',
        Address: 'N/A',
        city: 'N/A',
        State: 'N/A',
        pincode: '000000',
        Country: 'India',
        IsActive: true,
        CreatedAt: new Date(),
        UpdatedAt: new Date(),
      });

      await User.create({
        Name: `${s.school} Admin`,
        Username: s.Username,
        Email: `${s.Username}@school.in`,
        Password: password,
        IsActive: true,
        RoleId: schoolAdminRole.Id,
        OrganizationId: org.Id,
        CreatedAt: new Date(),
        UpdatedAt: new Date(),
      });

      console.log(`✅ Seeded ${s.school} with username "${s.Username}"`);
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
      where: { Username: usernames },
    });

    await Organization.destroy({
      where: {
        code: usernames.map(u => u.toUpperCase())
      },
    });

    console.log('❌ Deleted all seeded schools and admins.');
  },
};
