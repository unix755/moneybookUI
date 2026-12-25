import {ChangeDetectionStrategy, Component} from "@angular/core"

@Component({
    selector: "app-component-home",
    templateUrl: "./home.html",
    styleUrls: ["./home.css"],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class Home {
}
