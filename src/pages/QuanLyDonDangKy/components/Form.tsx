import { Button, Form, Input, Select, message } from 'antd';
import { useModel } from 'umi';
import { useEffect } from 'react';

const FormDonDangKy = () => {
	const { data, getData, row, isEdit, setVisible } = useModel('dondangky');
    const clubModel = useModel('caulacbo');
	const [form] = Form.useForm();

    useEffect(() => {
        if (!clubModel.data.length) clubModel.getData();
    }, []);

	return (
		<Form
			form={form}
			layout="vertical"
			onFinish={(values) => {
				let dataLocal: Registration.Record[];
				if (isEdit && row) {
					const index = data.findIndex((item) => item._id === row._id);
					const dataTemp = [...data];
					dataTemp.splice(index, 1, { ...row, ...values });
					dataLocal = dataTemp;
					message.success('Cập nhật thành công!');
				} else {
					const newItem = {
						...values,
						_id: Math.random().toString(36).substr(2, 9),
                        trangThai: 'Pending',
                        ghiChu: ''
					};
					dataLocal = [newItem as Registration.Record, ...data];
					message.success('Thêm mới thành công!');
				}
				
				localStorage.setItem('donDangKy', JSON.stringify(dataLocal));
				setVisible(false);
				getData();
			}}
			initialValues={row}
		>
			<Form.Item
				label='Họ tên'
				name='hoTen'
				rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
			>
				<Input placeholder="Nhập họ tên" />
			</Form.Item>

			<Form.Item
				label='Email'
				name='email'
				rules={[{ required: true, type: 'email', message: 'Email không hợp lệ!' }]}
			>
				<Input placeholder="Nhập email" />
			</Form.Item>

            <Form.Item
				label='Số điện thoại'
				name='soDienThoai'
				rules={[{ required: true, message: 'Vui lòng nhập SĐT!' }]}
			>
				<Input placeholder="Nhập số điện thoại" />
			</Form.Item>

            <Form.Item
				label='Giới tính'
				name='gioiTinh'
			>
				<Select 
                    options={[
                        { label: 'Nam', value: 'Nam' },
                        { label: 'Nữ', value: 'Nữ' },
                        { label: 'Khác', value: 'Khác' }
                    ]} 
                    placeholder="Chọn giới tính" 
                />
			</Form.Item>

            <Form.Item
				label='Địa chỉ'
				name='diaChi'
			>
				<Input.TextArea placeholder="Nhập địa chỉ" />
			</Form.Item>

            <Form.Item
				label='Sở trường'
				name='soTruong'
			>
				<Input.TextArea placeholder="Nhập sở trường" />
			</Form.Item>

            <Form.Item
				label='Câu lạc bộ muốn tham gia'
				name='cauLacBoId'
				rules={[{ required: true, message: 'Vui lòng chọn Câu lạc bộ!' }]}
			>
				<Select 
                    options={clubModel.data.map((c: Club.Record) => ({ label: c.tenCauLacBo, value: c._id }))} 
                    placeholder="Chọn câu lạc bộ" 
                />
			</Form.Item>

            <Form.Item
				label='Lý do đăng ký'
				name='lyDoDangKy'
			>
				<Input.TextArea placeholder="Nhập lý do" />
			</Form.Item>

			<div className='form-footer' style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
				<Button onClick={() => setVisible(false)}>Hủy</Button>
				<Button htmlType='submit' type='primary'>
					{isEdit ? 'Cập nhật' : 'Thêm mới'}
				</Button>
			</div>
		</Form>
	);
};

export default FormDonDangKy;
