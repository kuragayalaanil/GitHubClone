const fs = require("fs").promises;
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const commitController = async (message) => {
  const repopath = path.resolve(process.cwd(), ".myGit");
  const commitPath = path.join(repopath, "commits");
  const staggingPath = path.join(repopath, "stagging");

  try {
    const commitID = uuidv4();
    const commitDir = path.join(commitPath, commitID);
    await fs.mkdir(commitDir, { recursive: true });

    const files = await fs.readdir(staggingPath);
    for (const file of files) {
      await fs.copyFile(
        path.join(staggingPath, file),
        path.join(commitDir, file),
      );
    }

    await fs.writeFile(
      path.join(commitDir, "commit.json"),
      JSON.stringify({ message, Date: new Date().toISOString() }),
    );

    console.log(`Commit ${commitID} created with message :${message}`);
  } catch (error) {
    console.error("Error in Commiting files :", error);
  }
};

module.exports = { commitController };
