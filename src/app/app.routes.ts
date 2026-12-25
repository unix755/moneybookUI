import {NgModule} from "@angular/core"
import {RouterModule, Routes} from "@angular/router"
import {Product} from "./component/product/product"
import {Transaction} from "./component/transaction/transaction"
import {Type} from "./component/type/type"
import {Account} from "./component/account/account"
import {Home} from "./component/home/home"
import {TransactionSearch} from "./component/transaction-search/transaction-search"

const routes: Routes = [
    {path: "", redirectTo: "home", pathMatch: "full"},
    {path: "home", component: Home},
    {path: "product", component: Product},
    {path: "transaction", component: Transaction},
    {path: "type", component: Type},
    {path: "account", component: Account},
    {path: "transaction-search", component: TransactionSearch},
]

@NgModule({
    // 使用 hash 路由, 类似于 http://loaclhost/#/home 的路径形式
    imports: [RouterModule.forRoot(routes, {useHash: true})],
    exports: [RouterModule]
})
export class AppRoutes {
}
