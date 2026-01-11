const fs = require('fs');
const path = require('path');

exports.getSkills = (req, res) => {
  const dataPath = path.join(__dirname, '../data/skills.json');
  const skills = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  res.json(skills);
};
