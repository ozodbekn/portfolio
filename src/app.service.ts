import { Injectable } from "@nestjs/common";
import { readFileSync } from "fs";
import { join } from "path";

@Injectable()
export class AppService {
  front(): string {
    const htmlPath = join(__dirname, "portfolio.html");
    return readFileSync(htmlPath, "utf-8");
  }
}
