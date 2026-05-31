import chalk from "chalk";
import { select, isCancel } from "@clack/prompts";

export async function runCliMode() {
    while (true) {
        const mode = await select({
            message: "Please select the CLI mode you want to use",
            options: [
                { value: "Agent", label: "Agent Mode" },
                { value: "plan", label: "Plan Mode" },
                { value: "ask", label: "Ask Mode" },
                { value: "Back", label: "Back to the main menu" }
            ]
        });

        if (isCancel(mode) || mode === "Back") {
            console.log(chalk.red("Returning to the main menu..."));
            break;
        }
        if (mode === "Agent"){
            console.log(chalk.green("Agent Mode is not implemented yet. Please select another mode."));
        }
        if (mode === "plan"){
            console.log(chalk.green("Plan Mode is not implemented yet. Please select another mode."));
        }
        if (mode === "ask"){
            console.log(chalk.green("Ask Mode is not implemented yet. Please select another mode."));
        }

        if (mode !== "Agent" && mode !== "plan" && mode !== "ask") {
            console.log(chalk.red("Invalid mode selected. Please try again.or the mode is not implemented yet."));
        }
}}