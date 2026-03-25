import { useEffect } from 'react';
import { Row, Col, Card, Statistic, Button, message } from 'antd';
import { AppstoreOutlined, FormOutlined, CheckCircleOutlined, CloseCircleOutlined, DownloadOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import ColumnChart from '@/components/Chart/ColumnChart';
import * as XLSX from 'xlsx';

const BaoCaoThongKe = () => {
    const clubModel = useModel('caulacbo');
    const dondangkyModel = useModel('dondangky');

    useEffect(() => {
        if (!clubModel.data.length) clubModel.getData();
        if (!dondangkyModel.data.length) dondangkyModel.getData();
    }, []);

    const totalClubs = clubModel.data.length;
    const pending = dondangkyModel.data.filter(d => d.trangThai === 'Pending').length;
    const approved = dondangkyModel.data.filter(d => d.trangThai === 'Approved').length;
    const rejected = dondangkyModel.data.filter(d => d.trangThai === 'Rejected').length;

    // Prepare data for @/components/Chart/ColumnChart
    const xAxis = clubModel.data.map(c => c.tenCauLacBo);
    const yLabel = ['Pending', 'Approved', 'Rejected'];
    
    const pendingData: number[] = [];
    const approvedData: number[] = [];
    const rejectedData: number[] = [];

    clubModel.data.forEach(club => {
        const clubRegs = dondangkyModel.data.filter(d => d.cauLacBoId === club._id);
        pendingData.push(clubRegs.filter(d => d.trangThai === 'Pending').length);
        approvedData.push(clubRegs.filter(d => d.trangThai === 'Approved').length);
        rejectedData.push(clubRegs.filter(d => d.trangThai === 'Rejected').length);
    });

    const yAxis = [pendingData, approvedData, rejectedData];
    const colors = ['#faad14', '#52c41a', '#ff4d4f'];

    const handleExport = () => {
        const approvedRegs = dondangkyModel.data.filter(d => d.trangThai === 'Approved');
        if (approvedRegs.length === 0) {
            message.warning('Không có thành viên nào được duyệt để xuất báo cáo!');
            return;
        }

        const exportData = approvedRegs.map((reg, index) => {
            const club = clubModel.data.find(c => c._id === reg.cauLacBoId);
            return {
                'STT': index + 1,
                'Họ và tên': reg.hoTen,
                'Email': reg.email,
                'Số điện thoại': reg.soDienThoai,
                'Giới tính': reg.gioiTinh,
                'Địa chỉ': reg.diaChi,
                'Sở trường': reg.soTruong,
                'Câu lạc bộ': club ? club.tenCauLacBo : 'Không rõ'
            };
        });

        const worksheet = XLSX.utils.json_to_sheet(exportData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "ThongKeThanhVien");
        XLSX.writeFile(workbook, "DanhSachThanhVien_Approved.xlsx");
        message.success('Xuất file thành công!');
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2>Báo cáo và thống kê</h2>
                <Button 
                    type="primary" 
                    icon={<DownloadOutlined />} 
                    onClick={handleExport}
                >
                    Xuất danh sách (XLSX)
                </Button>
            </div>

            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Tổng số Câu lạc bộ"
                            value={totalClubs}
                            valueStyle={{ color: '#1890ff' }}
                            prefix={<AppstoreOutlined />}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Số đơn Chờ duyệt"
                            value={pending}
                            valueStyle={{ color: '#faad14' }}
                            prefix={<FormOutlined />}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Số đơn Đã duyệt"
                            value={approved}
                            valueStyle={{ color: '#52c41a' }}
                            prefix={<CheckCircleOutlined />}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Số đơn Từ chối"
                            value={rejected}
                            valueStyle={{ color: '#ff4d4f' }}
                            prefix={<CloseCircleOutlined />}
                        />
                    </Card>
                </Col>
            </Row>

            <Card title="Thống kê đăng ký theo Câu lạc bộ">
                <div style={{ height: 400 }}>
                    <ColumnChart 
                        xAxis={xAxis}
                        yAxis={yAxis}
                        yLabel={yLabel}
                        colors={colors}
                        height={350}
                        formatY={(val: number) => Math.round(val).toString()}
                    />
                </div>
            </Card>
        </div>
    );
}

export default BaoCaoThongKe;
