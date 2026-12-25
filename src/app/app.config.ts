// angular 模块
import {NgModule} from "@angular/core"
import {BrowserModule} from "@angular/platform-browser"
import {FormsModule} from "@angular/forms"
import {provideHttpClient, withXhr} from "@angular/common/http"

// ant design 模块
import {NzLayoutModule} from "ng-zorro-antd/layout"
import {NzMenuModule} from "ng-zorro-antd/menu"
import {NzButtonModule} from "ng-zorro-antd/button"
import {NzTableModule} from "ng-zorro-antd/table"
import {NzBadgeModule} from "ng-zorro-antd/badge"
import {NzModalModule} from "ng-zorro-antd/modal"
import {NzInputModule} from "ng-zorro-antd/input"
import {NzDatePickerModule} from "ng-zorro-antd/date-picker"
import {NzSelectModule} from "ng-zorro-antd/select"
import {NzStatisticModule} from "ng-zorro-antd/statistic"
import {NzIconModule} from "ng-zorro-antd/icon"
import {NzFlexModule} from "ng-zorro-antd/flex"
import {HomeOutline, SearchOutline, TableOutline} from "@ant-design/icons-angular/icons"
import {provideNzDateFnsAdapter} from 'ng-zorro-antd/core/time'

// 页面模块
import {App} from "./app"
import {AppRoutes} from "./app.routes"
import {Home} from "./component/home/home"
import {Transaction} from "./component/transaction/transaction"
import {TransactionEditor} from "./component/transaction-editor/transaction-editor"
import {TransactionSearch} from "./component/transaction-search/transaction-search"
import {Product} from "./component/product/product"
import {ProductEditor} from "./component/product-editor/product-editor"
import {Type} from "./component/type/type"
import {TypeEditor} from "./component/type-editor/type-editor"
import {Account} from "./component/account/account"
import {AccountEditor} from "./component/account-editor/account-editor"

// http 服务
import {TypeService} from "./service/type"
import {AccountService} from "./service/account"
import {TransactionService} from "./service/transaction"
import {ProductService} from "./service/product"

@NgModule({
    declarations: [
        App,
        Home,
        Transaction,
        TransactionEditor,
        TransactionSearch,
        Product,
        ProductEditor,
        Type,
        TypeEditor,
        Account,
        AccountEditor,
    ],
    imports: [
        AppRoutes,
        BrowserModule,
        NzLayoutModule,
        NzMenuModule,
        NzButtonModule,
        NzTableModule,
        NzBadgeModule,
        NzModalModule,
        NzInputModule,
        FormsModule,
        NzDatePickerModule,
        NzSelectModule,
        NzStatisticModule,
        NzFlexModule,
        NzIconModule.forRoot([HomeOutline, SearchOutline, TableOutline]),
    ],
    providers: [
        TransactionService,
        ProductService,
        TypeService,
        AccountService,
        provideHttpClient(withXhr()), provideNzDateFnsAdapter()
    ],
    bootstrap: [App]
})
export class AppConfig {
}
