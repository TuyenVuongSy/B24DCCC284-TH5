import { useState, useEffect } from 'react';

export default () => {
	const [data, setData] = useState<Registration.Record[]>([]);
	const [historyData, setHistoryData] = useState<ApprovalHistory.Record[]>([]);
	const [visible, setVisible] = useState<boolean>(false);
	const [isEdit, setIsEdit] = useState<boolean>(false);
	const [row, setRow] = useState<Registration.Record>();

    // States for batch approval/rejection logic
    const [selectedRows, setSelectedRows] = useState<Registration.Record[]>([]);
    const [rejectModalVisible, setRejectModalVisible] = useState<boolean>(false);
    const [historyModalVisible, setHistoryModalVisible] = useState<boolean>(false);

	const getData = () => {
		const dataLocal: Registration.Record[] = JSON.parse(localStorage.getItem('donDangKy') || '[]');
		setData(dataLocal);
        const historyLocal: ApprovalHistory.Record[] = JSON.parse(localStorage.getItem('lichSuDuyet') || '[]');
        setHistoryData(historyLocal);
	};

	useEffect(() => {
		getData();
	}, []);

	return {
		data,
		historyData,
		visible,
		setVisible,
		row,
		setRow,
		isEdit,
		setIsEdit,
		setData,
		getData,
        selectedRows,
        setSelectedRows,
        rejectModalVisible,
        setRejectModalVisible,
        historyModalVisible,
        setHistoryModalVisible
	};
};
