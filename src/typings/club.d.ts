declare namespace Club {
  export interface Record {
    _id: string;
    anhDaiDien: string;
    tenCauLacBo: string;
    ngayThanhLap: string;
    moTa: string;
    chuNhiem: string;
    hoatDong: boolean;
  }
}

declare namespace Registration {
  export interface Record {
    _id: string;
    hoTen: string;
    email: string;
    soDienThoai: string;
    gioiTinh: string;
    diaChi: string;
    soTruong: string;
    cauLacBoId: string;
    lyDoDangKy: string;
    trangThai: 'Pending' | 'Approved' | 'Rejected';
    ghiChu: string;
  }
}

declare namespace ApprovalHistory {
  export interface Record {
    _id: string;
    donDangKyId: string;
    hanhDong: 'Approved' | 'Rejected';
    thoiGian: string;
    lyDo: string;
    nguoiThucHien: string;
  }
}
