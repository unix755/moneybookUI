import {provideZoneChangeDetection} from "@angular/core"
import {platformBrowser} from "@angular/platform-browser"
import {AppConfig} from "./app/app.config"

platformBrowser().bootstrapModule(AppConfig, {applicationProviders: [provideZoneChangeDetection()]})
    .catch(err => console.error(err))
