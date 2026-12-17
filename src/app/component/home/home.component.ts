import {Component, ChangeDetectionStrategy} from "@angular/core"

@Component({
    selector: "app-component-home",
    templateUrl: "./home.component.html",
    styleUrls: ["./home.component.css"],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HomeComponent {
}
