import { Button, Form, Select, message } from 'antd';
import { useModel } from 'umi';

interface Props {
    selectedMembers: Registration.Record[];
    onClose: () => void;
    onSuccess: () => void;
}

const ChangeClubModal = ({ selectedMembers, onClose, onSuccess }: Props) => {
    const dondangkyModel = useModel('dondangky');
    const clubModel = useModel('caulacbo');
    const [form] = Form.useForm();

    const onSubmit = (values: { cauLacBoId: string }) => {
        const dataLocal: Registration.Record[] = JSON.parse(localStorage.getItem('donDangKy') || '[]');
        
        const targetIds = selectedMembers.map(m => m._id);
        const newDataLocal = dataLocal.map(item => {
            if (targetIds.includes(item._id)) {
                return { ...item, cauLacBoId: values.cauLacBoId };
            }
            return item;
        });

        localStorage.setItem('donDangKy', JSON.stringify(newDataLocal));
        message.success(`Đã chuyển thành công ${selectedMembers.length} thành viên!`);
        dondangkyModel.getData();
        onSuccess();
    };

    return (
        <Form form={form} layout="vertical" onFinish={onSubmit}>
            <p>Vui lòng chọn Câu lạc bộ mới cho <b>{selectedMembers.length}</b> thành viên đã chọn.</p>
            
            <Form.Item
                label="Câu lạc bộ chuyển đến"
                name="cauLacBoId"
                rules={[{ required: true, message: 'Vui lòng chọn CLB!' }]}
            >
                <Select
                    placeholder="Chọn câu lạc bộ mới"
                    options={clubModel.data.map((c: Club.Record) => ({ label: c.tenCauLacBo, value: c._id }))}
                />
            </Form.Item>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <Button onClick={onClose}>Hủy</Button>
                <Button htmlType="submit" type="primary">
                    Xác nhận
                </Button>
            </div>
        </Form>
    );
};

export default ChangeClubModal;
