#!/usr/bin/env bun
import { Command } from "commander";
import { runwakeup } from "./tui/wakeup.ts";

const program = new Command();

program
  .name("RIFECODER-build")
  .description("RIFECODER for project")
  .version("0.0.1");

program
  .command("wakeup")
  .description("show the banner and pick cli or teligram mode")
  .action(
    async()=>{
        await runwakeup()
    }
  );

  await program.parseAsync(process.argv)