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

export const ProductionList = () => {
  const {
    tableProps,
    setFilters,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
  } = useTable({
    resource: "productions",
    initialSorter: [{ field: "production_date", order: "asc" }],
    initialFilter: [{ field: "", operator: "", value: "" }],
    pagination: { current: 1, pageSize: 10 },
  });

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
      title="Data Produksi"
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
          dataIndex="batch_code"
          title="Kode Produksi"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex={["product", "name"]}
          title="Produk"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex="quantity"
          title="Qty"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex="failed_qty"
          title="Gagal"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex="good_qty"
          title="Bagus"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex="unit"
          title="Unit"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex="production_date"
          title="Tgl Produksi"
          render={(value) => <TextField value={value} />}
          sorter
        />
        <Table.Column
          dataIndex="finished_date"
          title="Tgl Selesai"
          render={(value) => <TextField value={value} />}
        />
        <Table.Column
          dataIndex="status"
          title="Status"
          render={(value) => <TextField value={value} />}
        />
        <Table.Column
          dataIndex="notes"
          title="Keterangan"
          render={(value) => <TextField value={value} />}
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
