import { GitHubBanner, Refine } from "@refinedev/core";
import {
  useNotificationProvider,
  ThemedLayout,
  ErrorComponent,
} from "@refinedev/antd";
import { dataProvider } from "./dataProvider";
import routerProvider, {
  NavigateToResource,
  UnsavedChangesNotifier,
  DocumentTitleHandler,
} from "@refinedev/react-router";
import { BrowserRouter, Routes, Route, Outlet } from "react-router";

import "@ant-design/v5-patch-for-react-19";
import "@refinedev/antd/dist/reset.css";

import {
  ProductList,
  ProductCreate,
  ProductEdit,
  ProductShow,
} from "./pages/products";
import {
  ProductionList,
  ProductionCreate,
  ProductionEdit,
  ProductionShow,
} from "./pages/productions";
import { SaleList } from "./pages/sales/list";
import { SaleCreate } from "./pages/sales/create";
import { SaleEdit } from "./pages/sales/edit";
import { SaleShow } from "./pages/sales/show";
import { DirectCostList } from "./pages/direct-costs/list";
import { DirectCostCreate } from "./pages/direct-costs/create";
import { DirectCostEdit } from "./pages/direct-costs/edit";
import { DirectCostShow } from "./pages/direct-costs/show";
import { OperationalCostList } from "./pages/operational-costs/list";
import { OperationalCostCreate } from "./pages/operational-costs/create";
import { OperationalCostEdit } from "./pages/operational-costs/edit";
import { OperationalCostShow } from "./pages/operational-costs/show";
import { DashboardPage } from "./pages/dashboard-page";

const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  return (
    <BrowserRouter>
      <GitHubBanner />
      <Refine
        dataProvider={dataProvider(API_URL)}
        routerProvider={routerProvider}
        resources={[
          {
            name: "dashboard",
            list: "/",
            meta: {
              label: "Beranda",
            },
          },
          {
            name: "products",
            list: "/products",
            create: "/products/create",
            edit: "/products/edit/:id",
            show: "/products/show/:id",
            meta: {
              label: "Produk",
            },
          },
          {
            name: "productions",
            list: "/productions",
            create: "/productions/create",
            edit: "/productions/edit/:id",
            show: "/productions/show/:id",
            meta: {
              label: "Produksi",
            },
          },
          {
            name: "direct-costs",
            list: "/direct-costs",
            create: "/direct-costs/create",
            edit: "/direct-costs/edit/:id",
            show: "/direct-costs/show/:id",
            meta: {
              label: "Biaya Produksi",
            },
          },
          {
            name: "operational-costs",
            list: "/operational-costs",
            create: "/operational-costs/create",
            edit: "/operational-costs/edit/:id",
            show: "/operational-costs/show/:id",
            meta: {
              label: "Biaya Operasional",
            },
          },
          {
            name: "sales",
            list: "/sales",
            create: "/sales/create",
            edit: "/sales/edit/:id",
            show: "/sales/show/:id",
            meta: {
              label: "Penjualan",
            },
          },
        ]}
        notificationProvider={useNotificationProvider}
        options={{
          warnWhenUnsavedChanges: true,
          syncWithLocation: true,
        }}
      >
        <Routes>
          <Route
            element={
              <ThemedLayout>
                <Outlet />
              </ThemedLayout>
            }
          >
            <Route path="/" element={<DashboardPage />} />

            <Route path="products">
              <Route index element={<ProductList />} />
              <Route path="create" element={<ProductCreate />} />
              <Route path="edit/:id" element={<ProductEdit />} />
              <Route path="show/:id" element={<ProductShow />} />
            </Route>

            <Route path="productions">
              <Route index element={<ProductionList />} />
              <Route path="create" element={<ProductionCreate />} />
              <Route path="edit/:id" element={<ProductionEdit />} />
              <Route path="show/:id" element={<ProductionShow />} />
            </Route>

            <Route path="direct-costs">
              <Route index element={<DirectCostList />} />
              <Route path="create" element={<DirectCostCreate />} />
              <Route path="edit/:id" element={<DirectCostEdit />} />
              <Route path="show/:id" element={<DirectCostShow />} />
            </Route>

            <Route path="operational-costs">
              <Route index element={<OperationalCostList />} />
              <Route path="create" element={<OperationalCostCreate />} />
              <Route path="edit/:id" element={<OperationalCostEdit />} />
              <Route path="show/:id" element={<OperationalCostShow />} />
            </Route>

            <Route path="sales">
              <Route index element={<SaleList />} />
              <Route path="create" element={<SaleCreate />} />
              <Route path="edit/:id" element={<SaleEdit />} />
              <Route path="show/:id" element={<SaleShow />} />
            </Route>

            <Route path="*" element={<ErrorComponent />} />
          </Route>
        </Routes>
        <UnsavedChangesNotifier />
        <DocumentTitleHandler />
      </Refine>
    </BrowserRouter>
  );
};

export default App;
