const fs = require("fs").promises;
const path = require("path");

const initController = async () => {
  const repoPath = path.resolve(process.cwd(), ".myGit");
  const commitPath = path.join(repoPath, "commits");

  try {
    await fs.mkdir(repoPath, { recursive: true });
    await fs.mkdir(commitPath, { recursive: true });
    await fs.writeFile(
      path.join(repoPath, "config.json"),
      JSON.stringify({ bucket: process.env.S3_BUCKET }),
    );
    console.log("Repository initialised");
  } catch (error) {
    console.error("Error initialising repositary", err);
  }
};

module.exports = { initController };
