import {select , isCancel} from "@clack/prompts";
import {runCliMode} from "../modes/cli.ts";


import chalk from "chalk";
import figlet from "figlet";

const BANNER_FONT = "ANSI Shadow";
const SHADOW = chalk.gray.dim;
const FACE = chalk.white.bold;

// function printBannerWithShadow(ascii: string) {
//     const bannerLines = ascii.replace(/\s+$/, '').split('\n');
//     const maxLen = Math.max(...bannerLines.map((l) => l.length), 0);
//     const rowWidth = maxLen + 2;

//     for (const line of bannerLines) {
//         console.log(
//             SHADOW((' ' + line).padEnd(rowWidth))
//         );
//     }

//     process.stdout.write(`\x1b[${bannerLines.length}A`);

//     for (const line of bannerLines) {
//         console.log(
//             FACE(line.padEnd(rowWidth))
//         );
//     }

//     console.log();
// }

export async function runwakeup() {
    let ascii:string;
    try{
        ascii = figlet.textSync("RIFECODER" , {font:BANNER_FONT})
    }catch(error){
        ascii =figlet.textSync("RIFECODER",{font:"standerd"})
    }

    // printBannerWithShadow(ascii)
    console.log(ascii)

    const mode = await select({
        message:"Please select the mode you want to use",
        options:[
            {value:"cli",label:"CLI Mode"},
            {value:"telegram",label:"Telegram Mode"},
            {value:"Exit",label:"Exit"}

        ]
    });

    if(isCancel(mode || mode === "Exit")){
        console.log(chalk.red("goodbye!"))
        return;
    }
    if(mode === "cli"){
        await runCliMode()
    } else if(mode === "telegram"){
        console.log(chalk.green("You have selected Telegram Mode"))
    } 

    
    
}