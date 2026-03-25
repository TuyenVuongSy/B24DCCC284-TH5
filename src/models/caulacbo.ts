import { useState, useEffect } from 'react';

export default () => {
	const [data, setData] = useState<Club.Record[]>([]);
	const [visible, setVisible] = useState<boolean>(false);
	const [isEdit, setIsEdit] = useState<boolean>(false);
	const [row, setRow] = useState<Club.Record>();

	const getData = () => {
		const dataLocal: Club.Record[] = JSON.parse(localStorage.getItem('cauLacBo') || '[]');
		setData(dataLocal);
	};

	useEffect(() => {
		getData();
	}, []);

	return {
		data,
		visible,
		setVisible,
		row,
		setRow,
		isEdit,
		setIsEdit,
		setData,
		getData,
	};
};
