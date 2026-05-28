import { Table, type TableProps } from 'antd';

interface GenericTableProps<T extends { id: string }> extends Pick<TableProps<T>, 'columns' | 'loading'> {
  dataSource: T[];
}

export function GenericTable<T extends { id: string }>({ dataSource, columns, loading }: GenericTableProps<T>) {
  return (
    <Table<T>
      rowKey="id"
      loading={loading}
      dataSource={dataSource}
      columns={columns}
      pagination={false}
    />
  );
}
