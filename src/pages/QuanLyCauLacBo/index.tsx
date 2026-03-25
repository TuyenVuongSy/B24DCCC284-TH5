import type { IColumn } from '@/components/Table/typing';
import { Button, Modal, Popconfirm, Avatar, Switch, message, Tag, Table } from 'antd';
import { useEffect } from 'react';
import { useModel, history } from 'umi';
import FormCauLacBo from './components/Form';
import moment from 'moment';

const QuanLyCauLacBo = () => {
	const { data, getData, setRow, isEdit, setVisible, setIsEdit, visible } = useModel('caulacbo');

	const columns: IColumn<Club.Record>[] = [
		{
			title: 'Ảnh đại diện',
			dataIndex: 'anhDaiDien',
			align: 'center',
			width: 120,
			render: (val) => <Avatar src={val ?? 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png'} size={64} shape='square' />
		},
		{
			title: 'Tên câu lạc bộ',
			dataIndex: 'tenCauLacBo',
			width: 250,
			filterType: 'string'
		},
		{
			title: 'Ngày thành lập',
			dataIndex: 'ngayThanhLap',
			width: 150,
			align: 'center',
			render: (val) => val ? moment(val).format('DD/MM/YYYY') : ''
		},
		{
			title: 'Chủ nhiệm CLB',
			dataIndex: 'chuNhiem',
			width: 200,
			filterType: 'string'
		},
		{
			title: 'Hoạt động',
			dataIndex: 'hoatDong',
			align: 'center',
			width: 120,
			render: (val) => val ? <Tag color="success">Có</Tag> : <Tag color="error">Không</Tag>
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 200,
			render: (record) => {
				return (
					<div>
						<Button
							style={{ marginRight: 10, marginBottom: 5 }}
							type='primary'
							onClick={() => {
								setVisible(true);
								setRow(record);
								setIsEdit(true);
							}}
						>
							Sửa
						</Button>
						<Popconfirm
							title="Bạn có chắc chắn muốn xóa Câu lạc bộ này?"
							onConfirm={() => {
								const newData = data.filter((item) => item._id !== record._id);
								localStorage.setItem('cauLacBo', JSON.stringify(newData));
								message.success('Xóa thành công!');
								getData();
							}}
						>
							<Button type='primary' danger style={{ marginBottom: 5 }}>
								Xóa
							</Button>
						</Popconfirm>
						<div style={{ marginTop: 5 }}>
							<Button
								type='default'
								onClick={() => {
									history.push(`/thanh-vien?clubId=${record._id}`);
								}}
							>
								Xem thành viên
							</Button>
						</div>
					</div>
				);
			},
		},
	];

	return (
		<div>
			<Button
				type='primary'
				onClick={() => {
					setVisible(true);
					setIsEdit(false);
					setRow(undefined);
				}}
				style={{ marginBottom: 16 }}
			>
				Thêm mới
			</Button>

			<Table
				dataSource={data}
				columns={columns}
				rowKey="_id"
                pagination={{ pageSize: 10 }}
			/>

			<Modal
				destroyOnClose
				footer={false}
				title={isEdit ? 'Chỉnh sửa Câu lạc bộ' : 'Thêm mới Câu lạc bộ'}
				visible={visible}
				width={800}
				onCancel={() => {
					setVisible(false);
				}}
			>
				<FormCauLacBo />
			</Modal>
		</div>
	);
};

export default QuanLyCauLacBo;
