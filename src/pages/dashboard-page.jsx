import { useState, useEffect } from "react";
import { useCustom } from "@refinedev/core";
import {
  Row,
  Col,
  Card,
  Statistic,
  Table,
  Segmented,
  Spin,
  Tag,
  Space,
  Typography,
  Select,
} from "antd";
import {
  BankOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  RiseOutlined,
  FallOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const apiUrl = import.meta.env.VITE_API_URL;

export const DashboardPage = () => {
  //   const [filter, setFilter] = useState("Minggu Ini");
  const { result, isLoading } = useCustom({
    url: `${apiUrl}/dashboard`,
    method: "get",
    // config: {
    //   query: {
    //     range: filter,
    //   },
    // },
  });

  const apiData = result?.data ? result.data : [];

  const [selectedProduct, setSelectedProduct] = useState("");

  const perProduct = Array.isArray(apiData?.perProduct)
    ? apiData.perProduct
    : [];

  // mapping karena backend pakai key dengan spasi
  const products = perProduct.map((item) => ({
    product: item.product,
    hpp: item.hpp,
    price: item.price,
    totalCost: item.totalCost,
    goodQty: item.goodQty,
  }));

  useEffect(() => {
    if (products.length > 0 && !selectedProduct) {
      setSelectedProduct(products[0].product);
    }
  }, [products]);

  const current = products.find((p) => p.product === selectedProduct);

  const yearMonth = new Date().toISOString().slice(0, 7);

  return (
    <>
      {/* Header & Filter */}
      {isLoading ? (
        <Spin />
      ) : (
        <>
          <Row
            justify="space-between"
            align="middle"
            style={{ marginBottom: 16 }}
          >
            <Col>
              <h2 style={{ marginBottom: 0 }}>Beranda</h2>
            </Col>
            <Col>
              <h2 style={{ marginBottom: 0 }}>{yearMonth}</h2>
            </Col>
            {/* <Col>
              <Segmented
                options={["Minggu Ini", "Bulan Ini"]}
                value={filter}
                onChange={setFilter}
              />
            </Col> */}
          </Row>

          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={24} sm={12} md={8}>
              <Card>
                <Statistic
                  title={`Total Penjualan`}
                  valueStyle={{ color: "green" }}
                  value={`Rp ${Math.floor(apiData.summary?.total_sales || 0)
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                  prefix={<ShoppingCartOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card>
                <Statistic
                  title={`Total Biaya Sarana Produksi`}
                  valueStyle={{ color: "red" }}
                  value={`Rp ${Math.floor(apiData.summary?.direct_cost || 0)
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                  prefix={<ShoppingCartOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card>
                <Statistic
                  title={`Total Biaya Operasional`}
                  valueStyle={{ color: "red" }}
                  value={`Rp ${Math.floor(
                    apiData.summary?.operational_cost || 0
                  )
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                  prefix={<ShoppingCartOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card>
                <Statistic
                  title={`Laba Kotor`}
                  valueStyle={{
                    color: apiData.summary?.gross_profit > 0 ? "green" : "red",
                  }}
                  value={`Rp ${Math.floor(apiData.summary?.gross_profit || 0)
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                  prefix={<ShoppingCartOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card>
                <Statistic
                  title={`Laba Bersih`}
                  valueStyle={{
                    color: apiData.summary?.net_profit > 0 ? "green" : "red",
                  }}
                  value={`Rp ${Math.floor(apiData.summary?.net_profit || 0)
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                  prefix={<ShoppingCartOutlined />}
                />
              </Card>
            </Col>
          </Row>

          {/* <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            <Col xs={24} md={12}>
              <Card title={`Omset (${filter})`} size="small">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={apiData.revenue_chart}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#1890ff"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Col>

            <Col xs={24} md={12}>
              <Card title={`Produk Terlaris (${filter})`} size="small">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={apiData.top_products}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="quantity"
                      fill="#52c41a"
                      radius={[5, 5, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            <Col xs={24} md={12}>
              <Card title="Stok Terbaru" size="small">
                <Table
                  loading={isLoading}
                  dataSource={apiData.current_stock}
                  pagination={false}
                  rowKey="id"
                >
                  <Table.Column
                    dataIndex="id"
                    title="No"
                    render={(value) => value}
                  />
                  <Table.Column
                    dataIndex="name"
                    title="Produk"
                    render={(value) => value}
                  />
                  <Table.Column
                    dataIndex="stock"
                    title="Stok"
                    render={(value) => value}
                  />
                </Table>
              </Card>
            </Col>

            <Col xs={24} md={12}>
              <Card title="Transaksi Belum Terbayar" size="small">
                <Table
                  loading={isLoading}
                  dataSource={apiData.unpaid_transactions}
                  pagination={false}
                  rowKey="id"
                  scroll={{ x: "max-content" }}
                >
                  <Table.Column
                    dataIndex="date"
                    title="Tanggal"
                    render={(value) => value}
                  />
                  <Table.Column
                    dataIndex="name"
                    title="Pelanggan"
                    render={(value) => value}
                  />
                  <Table.Column
                    dataIndex="address"
                    title="Alamat"
                    render={(value) => value}
                  />
                  <Table.Column
                    dataIndex="city"
                    title="Kota"
                    render={(value) => value}
                  />
                  <Table.Column
                    dataIndex="grand_total"
                    title="Total"
                    render={(value) =>
                      `Rp ${Math.floor(value)
                        .toString()
                        .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
                    }
                  />
                  <Table.Column
                    dataIndex="status"
                    title="Status"
                    render={(value) =>
                      value === "Belum Bayar" ? (
                        <Tag color="error">{value}</Tag>
                      ) : (
                        <Tag color="success">{value}</Tag>
                      )
                    }
                  />
                </Table>
              </Card>
            </Col>
          </Row> */}

          <Table
            loading={isLoading}
            dataSource={apiData.perProduct}
            pagination={false}
            rowKey="id"
            scroll={{ x: "max-content" }}
          >
            <Table.Column
              dataIndex="product"
              title="Produk"
              render={(value) => value}
            />
            <Table.Column
              dataIndex="hpp"
              title="HPP"
              render={(value) =>
                `Rp ${Math.floor(value)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
              }
            />
            <Table.Column
              dataIndex="price"
              title="Harga Jual"
              render={(value) =>
                `Rp ${Math.floor(value)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
              }
            />
            <Table.Column
              dataIndex="bep_pcs"
              title="BEP (pcs)"
              render={(value) => value}
            />
            <Table.Column
              dataIndex="sold_qty"
              title="Terjual (pcs)"
              render={(value) => value}
            />
          </Table>
        </>
      )}
    </>
  );
};
