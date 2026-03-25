import { Button, Form, Input, message } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';

const RejectModal = () => {
    const { 
        data, 
        getData, 
        row, 
        selectedRows, 
        setSelectedRows, 
        setRejectModalVisible 
    } = useModel('dondangky');
    const [form] = Form.useForm();

    const targets = selectedRows && selectedRows.length > 0 ? selectedRows : (row ? [row] : []);

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={(values) => {
                const dataLocal: Registration.Record[] = JSON.parse(localStorage.getItem('donDangKy') || '[]');
                const historyLocal: ApprovalHistory.Record[] = JSON.parse(localStorage.getItem('lichSuDuyet') || '[]');
                
                const changedIds = targets.map(r => r._id);
                const newDataLocal = dataLocal.map(item => {
                    if (changedIds.includes(item._id)) {
                        return { ...item, trangThai: 'Rejected' as const, ghiChu: values.lyDo };
                    }
                    return item;
                });

                const newHistoryEntries = targets.map((record: Registration.Record) => ({
                    _id: Math.random().toString(36).substr(2, 9),
                    donDangKyId: record._id,
                    hanhDong: 'Rejected' as const,
                    thoiGian: moment().toISOString(),
                    lyDo: values.lyDo,
                    nguoiThucHien: 'Admin'
                }));

                localStorage.setItem('donDangKy', JSON.stringify(newDataLocal));
                localStorage.setItem('lichSuDuyet', JSON.stringify([...newHistoryEntries, ...historyLocal]));
                
                message.success(`Đã từ chối ${targets.length} đơn đăng ký!`);
                getData();
                setSelectedRows([]);
                setRejectModalVisible(false);
            }}
        >
            <div style={{ marginBottom: 16 }}>
                Bạn đang từ chối {targets.length} đơn đăng ký. Vui lòng nhập lý do (Bắt buộc).
            </div>
            <Form.Item
                label="Lý do từ chối"
                name="lyDo"
                rules={[{ required: true, message: 'Bắt buộc phải nhập lý do từ chối' }]}
            >
                <Input.TextArea rows={4} placeholder="Nhập lý do..." />
            </Form.Item>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <Button onClick={() => setRejectModalVisible(false)}>Hủy</Button>
                <Button htmlType="submit" danger type="primary">
                    Từ chối
                </Button>
            </div>
        </Form>
    );
};

export default RejectModal;
