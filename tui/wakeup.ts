import {select , isCancel} from "@clack/prompts";

import chalk from "chalk";
import figlet from "figlet";

const BANNER_FONT = "ANSI Shadow";
const SHADOW = chalk.gray.dim;
const FACE = chalk.white.bold;

function printBannerWithShadow(ascii: string) {
    const bannerLines = ascii.replace(/\s+$/, '').split('\n');
    const maxLen = Math.max(...bannerLines.map((l) => l.length), 0);
    const rowWidth = maxLen + 2;

    for (const line of bannerLines) {
        console.log(
            SHADOW((' ' + line).padEnd(rowWidth))
        );
    }

    process.stdout.write(`\x1b[${bannerLines.length}A`);

    for (const line of bannerLines) {
        console.log(
            FACE(line.padEnd(rowWidth))
        );
    }

    console.log();
}

export async function runwakeup() {
    let ascii:string;
    try{
        ascii = figlet.textSync("RIFECODER" , {font:BANNER_FONT})
    }catch(error){
        ascii =figlet.textSync("RIFECODER",{font:"standerd"})
    }

    // printBannerWithShadow(ascii)
    console.log(ascii)
    console.log(chalk.redBright(ascii));
    printBannerWithShadow(ascii)
}
