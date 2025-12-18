import {
  List,
  TextField,
  useTable,
  EditButton,
  ShowButton,
  DeleteButton,
  CreateButton,
} from "@refinedev/antd";
import { Table, Space, Input, Typography, Pagination } from "antd";
import { PlusOutlined } from "@ant-design/icons";

export const DirectCostList = () => {
  const {
    tableProps,
    setFilters,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
  } = useTable({
    resource: "direct-costs",
    initialSorter: [{ field: "", order: "" }],
    initialFilter: [{ field: "", operator: "", value: "" }],
    pagination: { current: 1, pageSize: 10 },
  });

  const formatRupiah = (value) =>
    `Rp ${Math.round(value)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;

  return (
    <List
      headerButtons={() => (
        <Space>
          <Input.Search
            placeholder="Cari secara global"
            onSearch={(value) => {
              setFilters([{ field: "q", operator: "contains", value }]);
            }}
          />
          <CreateButton icon={<PlusOutlined />}>Tambah Data</CreateButton>
        </Space>
      )}
      title="Biaya Sarana Produksi"
    >
      <Table {...tableProps} rowKey="id" pagination={false}>
        <Table.Column
          title="No"
          render={(_, __, index) => {
            const currentPage = tableProps.pagination?.current ?? 1;
            const pageSize = tableProps.pagination?.pageSize ?? 10;
            return (currentPage - 1) * pageSize + (index + 1);
          }}
        />
        <Table.Column
          dataIndex={["production", "batch_code"]}
          title="Kode Produksi"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex={["production", "production_date"]}
          title="Tanggal"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex="name"
          title="Bahan"
          render={(value) => <TextField value={value} />}
          sorter
        />

        <Table.Column
          dataIndex="note"
          title="Keterangan"
          render={(value) => <TextField value={value} />}
        />
        <Table.Column
          dataIndex="amount"
          title="Nilai"
          render={(value) => <TextField value={formatRupiah(value)} />}
          sorter
        />
        {/* <Table.Column
          title="Aksi"
          dataIndex="actions"
          render={(_, record) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
              <ShowButton hideText size="small" recordItemId={record.id} />
              <DeleteButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        /> */}
      </Table>
      <div
        style={{
          marginTop: 16,
          textAlign: "right",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Typography.Text style={{ fontSize: "14px" }}>
          Total: {tableProps?.pagination?.total || 0} Produk
        </Typography.Text>
        <Pagination
          currentPage={currentPage}
          pageSize={pageSize}
          total={tableProps?.pagination?.total || 0}
          onChange={setCurrentPage}
          onShowSizeChange={(_, size) => setPageSize(size)}
          showSizeChanger
        />
      </div>
    </List>
  );
};
