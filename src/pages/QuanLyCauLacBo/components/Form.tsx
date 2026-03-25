import { Button, Form, Input, DatePicker, Switch, message } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';
import UploadFile from '@/components/Upload/UploadFile';
import TinyEditor from '@/components/TinyEditor';

const FormCauLacBo = () => {
	const { data, getData, row, isEdit, setVisible } = useModel('caulacbo');
	const [form] = Form.useForm();

	return (
		<Form
			form={form}
			layout="vertical"
			onFinish={(values) => {
				const submittedData = {
					...values,
					// Store dates as ISO string and tinyeditor may supply html
					ngayThanhLap: values.ngayThanhLap ? values.ngayThanhLap.toISOString() : undefined,
					hoatDong: values.hoatDong ?? false,
				};

				let dataLocal: Club.Record[];
				if (isEdit && row) {
					const index = data.findIndex((item) => item._id === row._id);
					const dataTemp = [...data];
					dataTemp.splice(index, 1, { ...row, ...submittedData });
					dataLocal = dataTemp;
					message.success('Cập nhật thành công!');
				} else {
					const newItem = {
						...submittedData,
						_id: Math.random().toString(36).substr(2, 9),
					};
					dataLocal = [newItem as Club.Record, ...data];
					message.success('Thêm mới thành công!');
				}
				
				localStorage.setItem('cauLacBo', JSON.stringify(dataLocal));
				setVisible(false);
				getData();
			}}
			initialValues={{
				...row,
				ngayThanhLap: row?.ngayThanhLap ? moment(row.ngayThanhLap) : undefined,
				hoatDong: row?.hoatDong ?? true
			}}
		>
			<Form.Item
				label='Tên câu lạc bộ'
				name='tenCauLacBo'
				rules={[{ required: true, message: 'Vui lòng nhập tên câu lạc bộ!' }]}
			>
				<Input placeholder="Nhập tên câu lạc bộ" />
			</Form.Item>

			<Form.Item
				label='Ảnh đại diện (URL)'
				name='anhDaiDien'
			>
				{/* Normally we can use UploadFile, but setting it as string URL for simplicity if Upload is complex, actually let's use string input or use simple upload if supported. Here use string URL. */}
				<Input placeholder="https://example.com/image.png" />
			</Form.Item>

			<Form.Item
				label='Ngày thành lập'
				name='ngayThanhLap'
			>
				<DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" placeholder="Chọn ngày thành lập" />
			</Form.Item>

			<Form.Item
				label='Chủ nhiệm CLB'
				name='chuNhiem'
			>
				<Input placeholder="Nhập tên chủ nhiệm" />
			</Form.Item>

			<Form.Item
				label='Mô tả'
				name='moTa'
			>
				<TinyEditor />
			</Form.Item>

			<Form.Item
				label='Trạng thái hoạt động'
				name='hoatDong'
				valuePropName="checked"
			>
				<Switch checkedChildren="Có" unCheckedChildren="Không" />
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

export default FormCauLacBo;
