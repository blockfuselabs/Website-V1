'use strict';

const previousDescription =
  'All four core tracks in one bundle — twelve months covering Basic, Intermediate, Advanced, and Professional, and saving ₦150,000 versus enrolling in them separately.';
const updatedDescription =
  'All four core tracks in one bundle — twelve months covering Basic, Intermediate, Advanced, and Professional, and saving ₦100,000 versus enrolling in them separately.';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkUpdate(
      'tracks',
      { price: 300000, description: updatedDescription },
      { key: 'full-program' }
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkUpdate(
      'tracks',
      { price: 250000, description: previousDescription },
      { key: 'full-program' }
    );
  },
};
