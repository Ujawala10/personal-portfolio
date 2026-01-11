const fs = require('fs');
const path = require('path');

exports.getProjects = (req, res) => {
  const dataPath = path.join(__dirname, '../data/projects.json');
  const projects = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  res.json(projects);
};
