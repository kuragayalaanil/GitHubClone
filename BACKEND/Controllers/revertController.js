const fs = require("fs");
const path = require("path");
const { promisify } = require("util");

const readDir = promisify(fs.readdir);
const copyFile = promisify(fs.copyFile);

const revertController = async (commitID) => {
  const repopath = path.resolve(process.cwd(), ".myGit");
  const commitsPath = path.join(repopath, "commits");

  try {
    const commitDir = path.join(commitsPath, commitID);
    const files = await readDir(commitDir);
    const parentDir = path.resolve(repopath, "..");

    for (const file of files) {
      await copyFile(path.join(commitDir, file), path.join(parentDir, file));
    }

    console.log(`Commit ${commitID} reverted Sucessfully`);
  } catch (error) {
    console.error("Unable to Revert :", error);
  }
};

module.exports = { revertController };
