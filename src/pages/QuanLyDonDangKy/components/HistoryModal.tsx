import { useModel } from 'umi';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import moment from 'moment';
import { Tag } from 'antd';

const HistoryModal = () => {
    const { historyData, row } = useModel('dondangky');

    // Filter history for the selected row
    const dataSource = historyData.filter((h: ApprovalHistory.Record) => h.donDangKyId === row?._id);

    const columns: IColumn<ApprovalHistory.Record>[] = [
        {
            title: 'Hành động',
            dataIndex: 'hanhDong',
            width: 100,
            render: (val) => val === 'Approved' ? <Tag color="success">Duyệt</Tag> : <Tag color="error">Từ chối</Tag>
        },
        {
            title: 'Người thực hiện',
            dataIndex: 'nguoiThucHien',
            width: 150
        },
        {
            title: 'Thời gian',
            dataIndex: 'thoiGian',
            width: 150,
            render: (val) => moment(val).format('HH:mm DD/MM/YYYY')
        },
        {
            title: 'Lý do / Ghi chú',
            dataIndex: 'lyDo',
            width: 200
        }
    ];

    return (
        <div>
            <h3 style={{ marginBottom: 16 }}>Lịch sử duyệt đơn của: {row?.hoTen}</h3>
            <TableStaticData
                data={dataSource}
                columns={columns}
                hasCreate={false}
                loading={false}
                otherProps={{ rowKey: "_id" }}
            />
        </div>
    );
};

export default HistoryModal;
