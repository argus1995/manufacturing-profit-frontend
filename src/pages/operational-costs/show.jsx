import { useShow, useOne } from "@refinedev/core";

import { Show, MarkdownField } from "@refinedev/antd";

import { Descriptions, Table, Typography } from "antd";

const { Title, Text } = Typography;

export const OperationalCostShow = () => {
  const { query: queryResult } = useShow();
  const { data, isLoading } = queryResult;
  const record = data?.data;

  console.log(data);

  return (
    <Show
      isLoading={isLoading}
      title="Detail Transaksi"
      headerButtons={() => null}
    >
      <Descriptions
        bordered
        column={1}
        size="middle"
        style={{ marginBottom: "10px" }}
      >
        <Descriptions.Item label="ID">{record?.id}</Descriptions.Item>
        <Descriptions.Item label="Tanggal">{record?.date}</Descriptions.Item>
        <Descriptions.Item label="Pelanggan">
          {record?.customer}
        </Descriptions.Item>
        <Descriptions.Item label="Grand Total">
          {`Rp ${Math.floor(record?.total_amount)
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
        </Descriptions.Item>
      </Descriptions>
      <Table dataSource={record?.items} rowKey="id" pagination={false}>
        <Table.Column dataIndex={["product", "name"]} title="Produk" />
        <Table.Column dataIndex="qty" title="Kuantitas (pcs)" />
        <Table.Column
          dataIndex="price"
          title="Harga"
          render={(value) =>
            `Rp ${Math.floor(value)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
          }
        />
        <Table.Column
          dataIndex="subtotal"
          title="Subtotal"
          render={(value) =>
            `Rp ${Math.floor(value)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
          }
        />
      </Table>
    </Show>
  );
};
