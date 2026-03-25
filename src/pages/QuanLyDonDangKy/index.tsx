import type { IColumn } from '@/components/Table/typing';
import { Button, Modal, Popconfirm, Tag, message, Table } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormDonDangKy from './components/Form';
import RejectModal from './components/RejectModal';
import HistoryModal from './components/HistoryModal';

import moment from 'moment';

const QuanLyDonDangKy = () => {
    const {
        data,
        getData,
        setRow,
        isEdit,
        setVisible,
        setIsEdit,
        visible,
        selectedRows,
        setSelectedRows,
        rejectModalVisible,
        setRejectModalVisible,
        historyModalVisible,
        setHistoryModalVisible
    } = useModel('dondangky');

    const clubModel = useModel('caulacbo');

    useEffect(() => {
        clubModel.getData();
    }, []);

    const handleApprove = (records: Registration.Record[]) => {
        const dataLocal: Registration.Record[] = JSON.parse(localStorage.getItem('donDangKy') || '[]');
        const historyLocal: ApprovalHistory.Record[] = JSON.parse(localStorage.getItem('lichSuDuyet') || '[]');

        const changedIds = records.map(r => r._id);
        const newDataLocal = dataLocal.map(item => {
            if (changedIds.includes(item._id)) {
                return { ...item, trangThai: 'Approved' as const, ghiChu: '' };
            }
            return item;
        });

        const newHistoryEntries = records.map(record => ({
            _id: Math.random().toString(36).substr(2, 9),
            donDangKyId: record._id,
            hanhDong: 'Approved' as const,
            thoiGian: moment().toISOString(),
            lyDo: 'Thỏa mãn điều kiện',
            nguoiThucHien: 'Admin'
        }));

        localStorage.setItem('donDangKy', JSON.stringify(newDataLocal));
        localStorage.setItem('lichSuDuyet', JSON.stringify([...newHistoryEntries, ...historyLocal]));
        message.success(`Đã duyệt ${records.length} đơn đăng ký!`);
        getData();
        setSelectedRows([]);
    };

    const columns: IColumn<Registration.Record>[] = [
        {
            title: 'Họ tên',
            dataIndex: 'hoTen',
            width: 150,
            filterType: 'string'
        },
        {
            title: 'SĐT',
            dataIndex: 'soDienThoai',
            width: 120,
            filterType: 'string'
        },
        {
            title: 'Câu lạc bộ',
            dataIndex: 'cauLacBoId',
            width: 150,
            render: (val) => {
                const club = clubModel.data.find(c => c._id === val);
                return club ? club.tenCauLacBo : 'Không rõ';
            }
        },
        {
            title: 'Trạng thái',
            dataIndex: 'trangThai',
            align: 'center',
            width: 120,
            render: (val) => {
                if (val === 'Approved') return <Tag color="success">Approved</Tag>;
                if (val === 'Rejected') return <Tag color="error">Rejected</Tag>;
                return <Tag color="warning">Pending</Tag>;
            }
        },
        {
            title: 'Thao tác',
            align: 'center',
            width: 250,
            render: (record) => {
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <Button
                                size="small"
                                type='primary'
                                onClick={() => {
                                    setVisible(true);
                                    setRow(record);
                                    setIsEdit(true);
                                }}
                            >
                                Chi tiết
                            </Button>
                            <Popconfirm
                                title="Xóa đơn đăng ký này?"
                                onConfirm={() => {
                                    const newData = data.filter((item) => item._id !== record._id);
                                    localStorage.setItem('donDangKy', JSON.stringify(newData));
                                    message.success('Xóa thành công!');
                                    getData();
                                }}
                            >
                                <Button size="small" type='primary' danger>
                                    Xóa
                                </Button>
                            </Popconfirm>
                        </div>
                        {record.trangThai === 'Pending' && (
                            <div style={{ display: 'flex', gap: 8 }}>
                                <Button
                                    size="small"
                                    onClick={() => handleApprove([record])}
                                    style={{ borderColor: 'green', color: 'green' }}
                                >
                                    Duyệt
                                </Button>
                                <Button
                                    size="small"
                                    danger
                                    onClick={() => {
                                        setRow(record);
                                        setSelectedRows([record]);
                                        setRejectModalVisible(true);
                                    }}
                                >
                                    Từ chối
                                </Button>
                            </div>
                        )}
                        <Button
                            size="small"
                            type="dashed"
                            onClick={() => {
                                setRow(record);
                                setHistoryModalVisible(true);
                            }}
                        >
                            Lịch sử
                        </Button>
                    </div>
                );
            },
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
                <Button
                    type='primary'
                    onClick={() => {
                        setVisible(true);
                        setIsEdit(false);
                        setRow(undefined);
                    }}
                >
                    Thêm mới
                </Button>

                {selectedRows.length > 0 && (
                    <>
                        <Button
                            style={{ backgroundColor: '#52c41a', color: 'white' }}
                            onClick={() => handleApprove(selectedRows)}
                        >
                            Duyệt {selectedRows.length} đơn đã chọn
                        </Button>
                        <Button
                            danger
                            onClick={() => {
                                setRejectModalVisible(true);
                            }}
                        >
                            Từ chối {selectedRows.length} đơn đã chọn
                        </Button>
                    </>
                )}
            </div>

            <Table
                dataSource={data}
                columns={columns as any}
                rowKey="_id"
                pagination={{ pageSize: 10 }}
                rowSelection={{
                    selectedRowKeys: selectedRows.map((r: any) => r._id),
                    onChange: (_, selectedRows) => {
                        setSelectedRows(selectedRows);
                    }
                }}
            />

            <Modal
                destroyOnClose
                footer={false}
                title={isEdit ? 'Chi tiết / Chỉnh sửa' : 'Thêm mới Đơn đăng ký'}
                visible={visible}
                width={800}
                onCancel={() => {
                    setVisible(false);
                }}
            >
                <FormDonDangKy />
            </Modal>

            <Modal
                destroyOnClose
                footer={false}
                title="Lý do từ chối"
                visible={rejectModalVisible}
                onCancel={() => setRejectModalVisible(false)}
            >
                <RejectModal />
            </Modal>

            <Modal
                destroyOnClose
                footer={false}
                title="Lịch sử thao tác"
                visible={historyModalVisible}
                width={700}
                onCancel={() => setHistoryModalVisible(false)}
            >
                <HistoryModal />
            </Modal>
        </div>
    );
};

export default QuanLyDonDangKy;
