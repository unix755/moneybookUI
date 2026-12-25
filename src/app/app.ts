import {ChangeDetectionStrategy, Component, isDevMode, OnInit} from "@angular/core"

@Component({
    selector: "app-root",
    templateUrl: "./app.html",
    styleUrls: ["./app.css"],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class App implements OnInit {
    // 初始化时判断运行环境变量
    ngOnInit() {
        if (isDevMode()) {
            server = "http://localhost:8000"
        } else {
            server = "http://192.168.1.2:8000"
        }
    }
}

// 导出环境变量供全局使用
export let server: string = ""