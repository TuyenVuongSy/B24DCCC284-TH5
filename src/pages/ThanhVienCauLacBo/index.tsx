import { useState, useEffect } from 'react';
import type { IColumn } from '@/components/Table/typing';
import { Button, Select, Modal, Table } from 'antd';
import { useModel, useLocation } from 'umi';
import ChangeClubModal from './components/ChangeClubModal';

const ThanhVienCauLacBo = () => {
    const dondangkyModel = useModel('dondangky');
    const clubModel = useModel('caulacbo');
    const location: any = useLocation();
    
    // Extract clubId from query string if navigating from Club page
    const query = new URLSearchParams(location.search);
    const filterClubId = query.get('clubId');

    const [selectedClub, setSelectedClub] = useState<string | undefined>(filterClubId || undefined);
    const [selectedRows, setSelectedRows] = useState<Registration.Record[]>([]);
    const [changeClubVisible, setChangeClubVisible] = useState(false);

    useEffect(() => {
        if (!clubModel.data.length) clubModel.getData();
        if (!dondangkyModel.data.length) dondangkyModel.getData();
    }, []);

    const approvedMembers = dondangkyModel.data.filter(item => item.trangThai === 'Approved');
    const displayMembers = selectedClub ? approvedMembers.filter(item => item.cauLacBoId === selectedClub) : approvedMembers;

    const columns: IColumn<Registration.Record>[] = [
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string'
		},
		{
			title: 'Email',
			dataIndex: 'email',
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
			title: 'Câu lạc bộ hiện tại',
			dataIndex: 'cauLacBoId',
			width: 150,
			render: (val) => {
                const club = clubModel.data.find(c => c._id === val);
                return club ? club.tenCauLacBo : 'Không rõ';
            }
		},
        {
			title: 'Sở trường',
			dataIndex: 'soTruong',
			width: 150
		}
	];

    return (
        <div>
            <div style={{ marginBottom: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span>Lọc theo CLB:</span>
                    <Select
                        style={{ width: 250 }}
                        placeholder="Tất cả CLB"
                        allowClear
                        value={selectedClub}
                        onChange={val => setSelectedClub(val)}
                        options={clubModel.data.map((c: Club.Record) => ({ label: c.tenCauLacBo, value: c._id }))}
                    />
                </div>
                
                {selectedRows.length > 0 && (
                    <Button 
                        type="primary"
                        onClick={() => setChangeClubVisible(true)}
                    >
                        Chuyển {selectedRows.length} thành viên sang CLB khác
                    </Button>
                )}
            </div>

            <Table
                dataSource={displayMembers}
                columns={columns as any}
                rowKey="_id"
                pagination={{ pageSize: 10 }}
                rowSelection={{
                    selectedRowKeys: selectedRows.map(r => r._id),
                    onChange: (_: any, selectedRows: any) => {
                        setSelectedRows(selectedRows);
                    }
                }}
            />

            <Modal
                title={`Đổi Câu lạc bộ cho ${selectedRows.length} thành viên`}
                visible={changeClubVisible}
                destroyOnClose
                footer={false}
                onCancel={() => setChangeClubVisible(false)}
            >
                <ChangeClubModal 
                    selectedMembers={selectedRows}
                    onClose={() => setChangeClubVisible(false)}
                    onSuccess={() => {
                        setSelectedRows([]);
                        setChangeClubVisible(false);
                    }}
                />
            </Modal>
        </div>
    );
};

export default ThanhVienCauLacBo;
