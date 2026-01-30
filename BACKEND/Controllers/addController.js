const fs = require("fs").promises;
const path = require("path");

const addController = async (filePath) => {
  const repopath = path.resolve(process.cwd(), ".myGit");
  const staggingPath = path.join(repopath, "stagging");

  try {
    await fs.mkdir(staggingPath, { recursive: true });
    const fileName = path.basename(filePath);
    await fs.copyFile(filePath, path.join(staggingPath, fileName));
    console.log(`File ${fileName} added to the staging area! `);
  } catch (error) {
    console.error("Error adding file:", err);
  }
};

module.exports = { addController };
