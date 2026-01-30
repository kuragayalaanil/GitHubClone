const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");
const { initController } = require("./controllers/initController");
const { addController } = require("./controllers/addController");
const { commitController } = require("./controllers/commitController");
const { pushController } = require("./controllers/pushController");
const { pullController } = require("./controllers/pullController");
const { revertController } = require("./controllers/revertController");
const { argv } = require("process");

yargs(hideBin(process.argv))
  .command("init", "Initialise a new repository", {}, initController)
  .command(
    "add <file>",
    "add a file to repository",
    (yargs) => {
      yargs.positional("file", {
        describe: "File to add to the staging area",
        type: "string",
      });
    },
    (argv) => {
      addController(argv.file);
    },
  )
  .command(
    "commit <message>",
    "Commit the staged files",
    (yargs) => {
      yargs.positional("message", {
        describe: "Commit message",
        type: "string",
      });
    },
    (argv) => {
      commitController(argv.message);
    },
  )
  .command("push", "Push commit to S3", {}, pushController)
  .command("pull", "Pull commits from S3", {}, pullController)
  .command(
    "revert <commitID>",
    "Revet to specific commit",
    (yargs) => {
      yargs.positional("commitID", {
        describe: "Commit ID to revert to",
        type: "string",
      });
    },
    (argv) => {
      revertController(argv.commitID);
    },
  )
  .demandCommand(1, "You need atleast one command")
  .help().argv;
