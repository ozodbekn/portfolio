import { Controller, Get, Redirect, Res } from "@nestjs/common";
import { Response } from "express";
import { AppService } from "./app.service";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getFront(@Res() res: Response) {
    res.type("html").send(this.appService.front());
  }

  @Get("telegram")
  @Redirect("https://t.me/ozodify", 302)
  redirectToTelegram() {}

  @Get("github")
  @Redirect("https://github.com/ozodbekn", 302)
  redirectToGithub() {}

  @Get("linkedin")
  @Redirect("https://www.linkedin.com/in/o-jalilov-5b348a372", 302)
  redirectToLinkedin() {}

  @Get("instagram")
  @Redirect("https://www.instagram.com/ozodify?igsh=dW5yYjZheXptbzc5", 302)
  redirectToInstagram() {}
}
