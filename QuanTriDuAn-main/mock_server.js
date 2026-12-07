const http = require('http');
const url = require('url');

const PORT = 8000;

// ============================================================
// DATA MẪU
// ============================================================

const users = {
  nguoimua: {
    user_id: 'BUYER_001', ma_nguoi_dung: 'BUYER_001', sub: 'BUYER_001',
    buyer_id: 'BUYER_001', login_name: 'nguoimua', ten_dang_nhap: 'nguoimua',
    user_name: 'Nguyễn Văn Người Mua', ten_nguoi_dung: 'Nguyễn Văn Người Mua',
    role: 'nguoi_mua', vai_tro: 'nguoi_mua',
    phone: '0912345678', sdt: '0912345678',
    address: '123 Đường Hai Bà Trưng, Quận 1, TP.HCM',
    dia_chi: '123 Đường Hai Bà Trưng, Quận 1, TP.HCM',
    gender: 'M', gioi_tinh: 'M',
    ten_nguoi_dung_day_du: 'Nguyễn Văn Người Mua'
  },
  nguoiban: {
    user_id: 'SELLER_001', ma_nguoi_dung: 'SELLER_001', sub: 'SELLER_001',
    seller_id: 'SELLER_001', stall_id: 'GH01', ma_gian_hang: 'GH01',
    login_name: 'nguoiban', ten_dang_nhap: 'nguoiban',
    user_name: 'Trần Thị Người Bán', ten_nguoi_dung: 'Trần Thị Người Bán',
    role: 'nguoi_ban', vai_tro: 'nguoi_ban',
    phone: '0901234567', sdt: '0901234567',
    address: 'Kiot A12 - Chợ Bến Thành, Quận 1, TP.HCM',
    dia_chi: 'Kiot A12 - Chợ Bến Thành, Quận 1, TP.HCM',
    gender: 'F', gioi_tinh: 'F'
  },
  admin: {
    user_id: 'ADMIN_001', ma_nguoi_dung: 'ADMIN_001', sub: 'ADMIN_001',
    login_name: 'admin', ten_dang_nhap: 'admin',
    user_name: 'Ban Quản Lý Chợ Bến Thành', ten_nguoi_dung: 'Ban Quản Lý Chợ Bến Thành',
    role: 'quan_ly_cho', vai_tro: 'quan_ly_cho',
    phone: '0988888888', sdt: '0988888888',
    address: 'Văn phòng BQL Chợ Bến Thành, Quận 1, TP.HCM',
    dia_chi: 'Văn phòng BQL Chợ Bến Thành, Quận 1, TP.HCM',
    gender: 'M', gioi_tinh: 'M'
  }
};

const categories = [
  { ma_nhom_nguyen_lieu: 'CAT01', category_id: 'CAT01', ten_nhom_nguyen_lieu: 'Thịt tươi sống', category_name: 'Thịt tươi sống', hinh_anh: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=300', so_nguyen_lieu: 12 },
  { ma_nhom_nguyen_lieu: 'CAT02', category_id: 'CAT02', ten_nhom_nguyen_lieu: 'Rau củ quả', category_name: 'Rau củ quả', hinh_anh: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300', so_nguyen_lieu: 24 },
  { ma_nhom_nguyen_lieu: 'CAT03', category_id: 'CAT03', ten_nhom_nguyen_lieu: 'Hải sản tươi sống', category_name: 'Hải sản tươi sống', hinh_anh: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300', so_nguyen_lieu: 18 },
  { ma_nhom_nguyen_lieu: 'CAT04', category_id: 'CAT04', ten_nhom_nguyen_lieu: 'Trái cây tươi', category_name: 'Trái cây tươi', hinh_anh: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=300', so_nguyen_lieu: 15 },
  { ma_nhom_nguyen_lieu: 'CAT05', category_id: 'CAT05', ten_nhom_nguyen_lieu: 'Gia vị & Đồ khô', category_name: 'Gia vị & Đồ khô', hinh_anh: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300', so_nguyen_lieu: 30 },
];

const ingredients = [
  { ma_nguyen_lieu: 'NL01', id: 'NL01', ten_nguyen_lieu: 'Thịt ba chỉ bò Úc', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT01', ten_nhom_nguyen_lieu: 'Thịt tươi sống', category_id: 'CAT01', so_gian_hang: 4, gia_goc: 220000, gia_cuoi: '220000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400' },
  { ma_nguyen_lieu: 'NL02', id: 'NL02', ten_nguyen_lieu: 'Thịt heo ba rọi rút sườn', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT01', ten_nhom_nguyen_lieu: 'Thịt tươi sống', category_id: 'CAT01', so_gian_hang: 6, gia_goc: 140000, gia_cuoi: '140000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400' },
  { ma_nguyen_lieu: 'NL03', id: 'NL03', ten_nguyen_lieu: 'Rau muống hạt sạch', don_vi: 'Bó', ma_nhom_nguyen_lieu: 'CAT02', ten_nhom_nguyen_lieu: 'Rau củ quả', category_id: 'CAT02', so_gian_hang: 8, gia_goc: 15000, gia_cuoi: '15000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400' },
  { ma_nguyen_lieu: 'NL04', id: 'NL04', ten_nguyen_lieu: 'Cà chua bi Đà Lạt', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT02', ten_nhom_nguyen_lieu: 'Rau củ quả', category_id: 'CAT02', so_gian_hang: 5, gia_goc: 35000, gia_cuoi: '35000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400' },
  { ma_nguyen_lieu: 'NL05', id: 'NL05', ten_nguyen_lieu: 'Tôm sú sống tự nhiên', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT03', ten_nhom_nguyen_lieu: 'Hải sản tươi sống', category_id: 'CAT03', so_gian_hang: 3, gia_goc: 250000, gia_cuoi: '250000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400' },
  { ma_nguyen_lieu: 'NL06', id: 'NL06', ten_nguyen_lieu: 'Cá hồi Na Uy phi lê', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT03', ten_nhom_nguyen_lieu: 'Hải sản tươi sống', category_id: 'CAT03', so_gian_hang: 2, gia_goc: 380000, gia_cuoi: '380000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400' },
  { ma_nguyen_lieu: 'NL07', id: 'NL07', ten_nguyen_lieu: 'Xoài cát Hòa Lộc', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT04', ten_nhom_nguyen_lieu: 'Trái cây tươi', category_id: 'CAT04', so_gian_hang: 4, gia_goc: 80000, gia_cuoi: '80000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1501746877-14782df58970?w=400' },
  { ma_nguyen_lieu: 'NL08', id: 'NL08', ten_nguyen_lieu: 'Nước mắm Phú Quốc 35 độ', don_vi: 'Chai', ma_nhom_nguyen_lieu: 'CAT05', ten_nhom_nguyen_lieu: 'Gia vị & Đồ khô', category_id: 'CAT05', so_gian_hang: 7, gia_goc: 45000, gia_cuoi: '45000', ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },
];

const stalls = [
  {
    ma_gian_hang: 'GH01', id: 'GH01', ten_gian_hang: 'Sạp Thịt Cô Ba', vi_tri: 'Khu A - Số 12',
    so_dien_thoai: '0901234567', dia_chi: 'Kiot A12 - Chợ Bến Thành',
    danh_gia: 4.9, rating: 4.9, tinh_trang: 'dang_mo_cua',
    so_san_pham: 15, so_danh_gia: 128, ma_cho: 'C01',
    hinh_anh: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    ngay_dang_ky: '2022-01-15',
    cho: { ma_cho: 'C01', ten_cho: 'Chợ Bến Thành', dia_chi: 'Phường Bến Thành, Quận 1, TP.HCM' }
  },
  {
    ma_gian_hang: 'GH02', id: 'GH02', ten_gian_hang: 'Vựa Rau Sạch Chú Bảy', vi_tri: 'Khu B - Số 05',
    so_dien_thoai: '0902345678', dia_chi: 'Kiot B05 - Chợ Bến Thành',
    danh_gia: 4.8, rating: 4.8, tinh_trang: 'dang_mo_cua',
    so_san_pham: 28, so_danh_gia: 203, ma_cho: 'C01',
    hinh_anh: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400',
    ngay_dang_ky: '2021-06-20',
    cho: { ma_cho: 'C01', ten_cho: 'Chợ Bến Thành', dia_chi: 'Phường Bến Thành, Quận 1, TP.HCM' }
  },
  {
    ma_gian_hang: 'GH03', id: 'GH03', ten_gian_hang: 'Hải Sản Tươi Sống Đại Dương', vi_tri: 'Khu C - Số 01',
    so_dien_thoai: '0903456789', dia_chi: 'Kiot C01 - Chợ Bến Thành',
    danh_gia: 5.0, rating: 5.0, tinh_trang: 'dang_mo_cua',
    so_san_pham: 20, so_danh_gia: 89, ma_cho: 'C01',
    hinh_anh: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400',
    ngay_dang_ky: '2023-03-01',
    cho: { ma_cho: 'C01', ten_cho: 'Chợ Bến Thành', dia_chi: 'Phường Bến Thành, Quận 1, TP.HCM' }
  }
];

// Ingredients per stall for stall detail
const stallIngredients = {
  GH01: [
    { ma_nguyen_lieu: 'NL01', ten_nguyen_lieu: 'Thịt ba chỉ bò Úc', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT01', ten_nhom_nguyen_lieu: 'Thịt tươi sống', gia_goc: 220000, gia_cuoi: 220000, so_luong_ban: 50, phan_tram_giam_gia: 0, ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400' },
    { ma_nguyen_lieu: 'NL02', ten_nguyen_lieu: 'Thịt heo ba rọi rút sườn', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT01', ten_nhom_nguyen_lieu: 'Thịt tươi sống', gia_goc: 140000, gia_cuoi: 133000, so_luong_ban: 30, phan_tram_giam_gia: 5, ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400' },
  ],
  GH02: [
    { ma_nguyen_lieu: 'NL03', ten_nguyen_lieu: 'Rau muống hạt sạch', don_vi: 'Bó', ma_nhom_nguyen_lieu: 'CAT02', ten_nhom_nguyen_lieu: 'Rau củ quả', gia_goc: 15000, gia_cuoi: 15000, so_luong_ban: 100, phan_tram_giam_gia: 0, ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400' },
    { ma_nguyen_lieu: 'NL04', ten_nguyen_lieu: 'Cà chua bi Đà Lạt', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT02', ten_nhom_nguyen_lieu: 'Rau củ quả', gia_goc: 35000, gia_cuoi: 35000, so_luong_ban: 60, phan_tram_giam_gia: 0, ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400' },
  ],
  GH03: [
    { ma_nguyen_lieu: 'NL05', ten_nguyen_lieu: 'Tôm sú sống tự nhiên', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT03', ten_nhom_nguyen_lieu: 'Hải sản tươi sống', gia_goc: 250000, gia_cuoi: 237500, so_luong_ban: 20, phan_tram_giam_gia: 5, ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400' },
    { ma_nguyen_lieu: 'NL06', ten_nguyen_lieu: 'Cá hồi Na Uy phi lê', don_vi: 'Kg', ma_nhom_nguyen_lieu: 'CAT03', ten_nhom_nguyen_lieu: 'Hải sản tươi sống', gia_goc: 380000, gia_cuoi: 380000, so_luong_ban: 10, phan_tram_giam_gia: 0, ngay_cap_nhat: '2026-10-24', hinh_anh: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400' },
  ]
};

// Sellers per ingredient for ingredient detail
const ingredientSellers = {
  NL01: [
    { ma_gian_hang: 'GH01', ten_gian_hang: 'Sạp Thịt Cô Ba', vi_tri: 'Khu A - Số 12', ma_cho: 'C01', gia_goc: 220000, gia_cuoi: '220000', hinh_anh: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', ngay_cap_nhat: '2026-10-24', so_luong_ban: 50, don_vi_ban: 'Kg', tinh_trang: 'dang_mo_cua' }
  ],
  NL02: [
    { ma_gian_hang: 'GH01', ten_gian_hang: 'Sạp Thịt Cô Ba', vi_tri: 'Khu A - Số 12', ma_cho: 'C01', gia_goc: 140000, gia_cuoi: '133000', hinh_anh: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', ngay_cap_nhat: '2026-10-24', so_luong_ban: 30, don_vi_ban: 'Kg', tinh_trang: 'dang_mo_cua' }
  ],
  NL03: [
    { ma_gian_hang: 'GH02', ten_gian_hang: 'Vựa Rau Sạch Chú Bảy', vi_tri: 'Khu B - Số 05', ma_cho: 'C01', gia_goc: 15000, gia_cuoi: '15000', hinh_anh: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400', ngay_cap_nhat: '2026-10-24', so_luong_ban: 100, don_vi_ban: 'Bó', tinh_trang: 'dang_mo_cua' }
  ],
  NL04: [
    { ma_gian_hang: 'GH02', ten_gian_hang: 'Vựa Rau Sạch Chú Bảy', vi_tri: 'Khu B - Số 05', ma_cho: 'C01', gia_goc: 35000, gia_cuoi: '35000', hinh_anh: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400', ngay_cap_nhat: '2026-10-24', so_luong_ban: 60, don_vi_ban: 'Kg', tinh_trang: 'dang_mo_cua' }
  ],
  NL05: [
    { ma_gian_hang: 'GH03', ten_gian_hang: 'Hải Sản Tươi Sống Đại Dương', vi_tri: 'Khu C - Số 01', ma_cho: 'C01', gia_goc: 250000, gia_cuoi: '237500', hinh_anh: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400', ngay_cap_nhat: '2026-10-24', so_luong_ban: 20, don_vi_ban: 'Kg', tinh_trang: 'dang_mo_cua' }
  ],
  NL06: [
    { ma_gian_hang: 'GH03', ten_gian_hang: 'Hải Sản Tươi Sống Đại Dương', vi_tri: 'Khu C - Số 01', ma_cho: 'C01', gia_goc: 380000, gia_cuoi: '380000', hinh_anh: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400', ngay_cap_nhat: '2026-10-24', so_luong_ban: 10, don_vi_ban: 'Kg', tinh_trang: 'dang_mo_cua' }
  ],
};

const timeSlots = [
  { id: 'KG01', time_slot_id: 'KG01', name: '07:00 - 09:00 (Sáng sớm)' },
  { id: 'KG02', time_slot_id: 'KG02', name: '09:00 - 11:00 (Buổi sáng)' },
  { id: 'KG03', time_slot_id: 'KG03', name: '15:00 - 17:00 (Buổi chiều)' }
];

// In-memory cart
let cartItems = [];
let orderIdCounter = 1001;

const orders = [
  {
    order_id: 'DH001', ma_don_hang: 'DH001',
    tong_tien: 255000, total_price: 255000,
    tinh_trang_don_hang: 'dang_giao', order_status: 'dang_giao',
    ngay_tao: '2026-10-23 08:30:00',
    delivery_time: '2026-10-24T10:00:00Z',
    thoi_gian_giao_hang: '2026-10-24T10:00:00Z',
    delivery_address: '123 Đường Hai Bà Trưng, Quận 1, TP.HCM',
    dia_chi_giao_hang: '123 Đường Hai Bà Trưng, Quận 1, TP.HCM',
    nguoi_mua: { ma_nguoi_mua: 'BUYER_001', ten_nguoi_dung: 'Nguyễn Văn Người Mua', sdt: '0912345678' },
    nguyen_lieu: [
      { ma_nguyen_lieu: 'NL01', ten_nguyen_lieu: 'Thịt ba chỉ bò Úc', so_luong: 1, don_gia: 220000, thanh_tien: 220000 },
      { ma_nguyen_lieu: 'NL04', ten_nguyen_lieu: 'Cà chua bi Đà Lạt', so_luong: 1, don_gia: 35000, thanh_tien: 35000 }
    ],
    chi_tiet_don_hang: [
      { ma_nguyen_lieu: 'NL01', ten_nguyen_lieu: 'Thịt ba chỉ bò Úc', so_luong: 1, don_gia: 220000, thanh_tien: 220000 },
      { ma_nguyen_lieu: 'NL04', ten_nguyen_lieu: 'Cà chua bi Đà Lạt', so_luong: 1, don_gia: 35000, thanh_tien: 35000 }
    ]
  },
  {
    order_id: 'DH002', ma_don_hang: 'DH002',
    tong_tien: 570000, total_price: 570000,
    tinh_trang_don_hang: 'hoan_thanh', order_status: 'hoan_thanh',
    ngay_tao: '2026-10-22 14:00:00',
    delivery_time: '2026-10-22T16:00:00Z',
    thoi_gian_giao_hang: '2026-10-22T16:00:00Z',
    delivery_address: '456 Đường Lê Lợi, Quận 1, TP.HCM',
    dia_chi_giao_hang: '456 Đường Lê Lợi, Quận 1, TP.HCM',
    nguoi_mua: { ma_nguoi_mua: 'BUYER_001', ten_nguoi_dung: 'Nguyễn Văn Người Mua', sdt: '0912345678' },
    nguyen_lieu: [
      { ma_nguyen_lieu: 'NL05', ten_nguyen_lieu: 'Tôm sú sống tự nhiên', so_luong: 2, don_gia: 250000, thanh_tien: 500000 },
      { ma_nguyen_lieu: 'NL03', ten_nguyen_lieu: 'Rau muống hạt sạch', so_luong: 2, don_gia: 15000, thanh_tien: 30000 },
      { ma_nguyen_lieu: 'NL08', ten_nguyen_lieu: 'Nước mắm Phú Quốc 35 độ', so_luong: 1, don_gia: 45000, thanh_tien: 45000 }
    ],
    chi_tiet_don_hang: [
      { ma_nguyen_lieu: 'NL05', ten_nguyen_lieu: 'Tôm sú sống tự nhiên', so_luong: 2, don_gia: 250000, thanh_tien: 500000 },
      { ma_nguyen_lieu: 'NL03', ten_nguyen_lieu: 'Rau muống hạt sạch', so_luong: 2, don_gia: 15000, thanh_tien: 30000 },
      { ma_nguyen_lieu: 'NL08', ten_nguyen_lieu: 'Nước mắm Phú Quốc 35 độ', so_luong: 1, don_gia: 45000, thanh_tien: 45000 }
    ]
  }
];

// Mon an (dish) categories + dishes
const monAnCategories = [
  { ma_danh_muc: 'DM01', ten_danh_muc: 'Cơm', hinh_anh: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300' },
  { ma_danh_muc: 'DM02', ten_danh_muc: 'Bún & Phở', hinh_anh: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=300' },
  { ma_danh_muc: 'DM03', ten_danh_muc: 'Canh & Lẩu', hinh_anh: 'https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=300' },
];

const monAnList = [
  { ma_mon_an: 'MA01', ten_mon_an: 'Cơm tấm sườn bì chả', ma_danh_muc: 'DM01', ten_danh_muc: 'Cơm', gia_tham_khao: 45000, hinh_anh: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
  { ma_mon_an: 'MA02', ten_mon_an: 'Phở bò tái chín đặc biệt', ma_danh_muc: 'DM02', ten_danh_muc: 'Bún & Phở', gia_tham_khao: 65000, hinh_anh: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400' },
  { ma_mon_an: 'MA03', ten_mon_an: 'Canh chua cá lóc', ma_danh_muc: 'DM03', ten_danh_muc: 'Canh & Lẩu', gia_tham_khao: 55000, hinh_anh: 'https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=400' },
];

const sellersList = [
  { ma_nguoi_ban: 'SELLER_001', ten_nguoi_dung: 'Trần Thị Người Bán', ten_gian_hang: 'Sạp Thịt Cô Ba', ma_gian_hang: 'GH01', trang_thai: 'dang_hoat_dong', ngay_dang_ky: '2022-01-15', so_dien_thoai: '0901234567' },
  { ma_nguoi_ban: 'SELLER_002', ten_nguoi_dung: 'Lê Văn Bảy', ten_gian_hang: 'Vựa Rau Sạch Chú Bảy', ma_gian_hang: 'GH02', trang_thai: 'dang_hoat_dong', ngay_dang_ky: '2021-06-20', so_dien_thoai: '0902345678' },
  { ma_nguoi_ban: 'SELLER_003', ten_nguoi_dung: 'Phạm Thị Đại Dương', ten_gian_hang: 'Hải Sản Tươi Sống Đại Dương', ma_gian_hang: 'GH03', trang_thai: 'dang_hoat_dong', ngay_dang_ky: '2023-03-01', so_dien_thoai: '0903456789' },
];

// ============================================================
// SERVER
// ============================================================

function sendJson(res, statusCode, data) {
  const json = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, X-Requested-With',
    'Content-Length': Buffer.byteLength(json)
  });
  res.end(json);
}

function meta(list, page = 1, limit = 12) {
  return { page, limit, total: list.length, hasNext: list.length > limit };
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, X-Requested-With'
    });
    return res.end();
  }

  const parsedUrl = url.parse(req.url, true);
  let pathname = parsedUrl.pathname || '/';
  if (pathname.length > 1 && pathname.endsWith('/')) pathname = pathname.slice(0, -1);
  const q = parsedUrl.query;

  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${pathname}`);

  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    let j = {};
    try { if (body) j = JSON.parse(body); } catch (_) {}

    // ─── HEALTH ─────────────────────────────────────────────────
    if (pathname === '/' || pathname === '/health') {
      return sendJson(res, 200, { status: 'ok', app: 'DNGO Local Mock Backend', time: new Date().toISOString() });
    }

    // ─── AUTH ────────────────────────────────────────────────────
    if (pathname === '/api/auth/login' && req.method === 'POST') {
      const username = (j.ten_dang_nhap || j.username || '').trim().toLowerCase();
      let userData = users[username];
      if (!userData) {
        // Dynamic user based on name patterns
        let role = 'nguoi_mua';
        if (username.includes('admin') || username.includes('quan')) role = 'quan_ly_cho';
        else if (username.includes('ban') || username.includes('sell')) role = 'nguoi_ban';
        userData = {
          user_id: 'USR_' + Math.floor(Math.random() * 9000 + 1000),
          ma_nguoi_dung: 'USR_DYN',
          sub: 'USR_DYN',
          buyer_id: 'BUYER_DYN',
          login_name: username,
          ten_dang_nhap: username,
          user_name: username,
          ten_nguoi_dung: username,
          role, vai_tro: role,
          phone: '0900000000', sdt: '0900000000',
          address: 'TP.HCM', dia_chi: 'TP.HCM',
          gender: 'M', gioi_tinh: 'M'
        };
      }
      const token = 'dngo_local_' + Buffer.from(username).toString('base64') + '_' + Date.now();
      return sendJson(res, 200, { token, data: userData });
    }

    if (pathname === '/api/auth/register' && req.method === 'POST') {
      const username = j.ten_dang_nhap || 'user_new';
      const role = j.role || 'nguoi_mua';
      return sendJson(res, 201, {
        token: 'dngo_local_' + Buffer.from(username).toString('base64'),
        data: {
          sub: 'USR_NEW', user_id: 'USR_NEW', ma_nguoi_dung: 'USR_NEW',
          buyer_id: 'BUYER_NEW', role, vai_tro: role,
          login_name: username, ten_dang_nhap: username,
          user_name: j.ten_nguoi_dung || username,
          ten_nguoi_dung: j.ten_nguoi_dung || username
        }
      });
    }

    if (pathname === '/api/auth/me') {
      return sendJson(res, 200, { data: users.nguoimua });
    }

    // ─── BUYER: CATEGORIES ──────────────────────────────────────
    if (pathname === '/api/buyer/danh-muc-nguyen-lieu') {
      return sendJson(res, 200, { data: categories, meta: meta(categories) });
    }

    if (pathname === '/api/buyer/danh-muc-mon-an') {
      return sendJson(res, 200, { data: monAnCategories, meta: meta(monAnCategories) });
    }

    // ─── BUYER: INGREDIENTS ─────────────────────────────────────
    if (pathname === '/api/buyer/nguyen-lieu' && req.method === 'GET') {
      let list = [...ingredients];
      if (q.ma_nhom_nguyen_lieu) list = list.filter(i => i.ma_nhom_nguyen_lieu === q.ma_nhom_nguyen_lieu);
      if (q.search) list = list.filter(i => i.ten_nguyen_lieu.toLowerCase().includes(q.search.toLowerCase()));
      return sendJson(res, 200, { data: list, meta: meta(list, parseInt(q.page) || 1, parseInt(q.limit) || 12) });
    }

    // Detail: /api/buyer/nguyen-lieu/{id}
    const ingDetailMatch = pathname.match(/^\/api\/buyer\/nguyen-lieu\/([^\/]+)$/);
    if (ingDetailMatch) {
      const id = ingDetailMatch[1];
      const ing = ingredients.find(i => i.ma_nguyen_lieu === id) || ingredients[0];
      const sellers = ingredientSellers[id] || ingredientSellers[ingredients[0].ma_nguyen_lieu] || [];
      return sendJson(res, 200, {
        success: true,
        detail: {
          ma_nguyen_lieu: ing.ma_nguyen_lieu,
          ten_nguyen_lieu: ing.ten_nguyen_lieu,
          don_vi: ing.don_vi,
          ma_nhom_nguyen_lieu: ing.ma_nhom_nguyen_lieu,
          ten_nhom_nguyen_lieu: ing.ten_nhom_nguyen_lieu,
          so_gian_hang: sellers.length,
          gia_goc: ing.gia_goc,
          gia_cuoi: ing.gia_cuoi,
          ngay_cap_nhat_moi_nhat: ing.ngay_cap_nhat,
          hinh_anh_moi_nhat: ing.hinh_anh
        },
        sellers: {
          data: sellers,
          meta: { page: 1, limit: 12, total: sellers.length, hasNext: false }
        }
      });
    }

    // ─── BUYER: DISHES ──────────────────────────────────────────
    if (pathname === '/api/buyer/mon-an') {
      return sendJson(res, 200, { data: monAnList, meta: meta(monAnList) });
    }

    const monAnDetailMatch = pathname.match(/^\/api\/buyer\/mon-an\/([^\/]+)$/);
    if (monAnDetailMatch) {
      const id = monAnDetailMatch[1];
      const dish = monAnList.find(m => m.ma_mon_an === id) || monAnList[0];
      return sendJson(res, 200, { success: true, data: dish });
    }

    // ─── BUYER: STALLS ──────────────────────────────────────────
    if (pathname === '/api/buyer/gian-hang' && req.method === 'GET') {
      return sendJson(res, 200, { data: stalls, meta: meta(stalls, 1, 30) });
    }

    const stallDetailMatch = pathname.match(/^\/api\/buyer\/gian-hang\/([^\/]+)$/);
    if (stallDetailMatch) {
      const id = stallDetailMatch[1];
      const stall = stalls.find(s => s.ma_gian_hang === id) || stalls[0];
      const products = stallIngredients[stall.ma_gian_hang] || [];
      return sendJson(res, 200, {
        success: true,
        detail: {
          ma_gian_hang: stall.ma_gian_hang,
          ten_gian_hang: stall.ten_gian_hang,
          vi_tri: stall.vi_tri,
          hinh_anh: stall.hinh_anh,
          danh_gia_tb: stall.danh_gia,
          ngay_dang_ky: stall.ngay_dang_ky,
          so_san_pham: stall.so_san_pham,
          so_danh_gia: stall.so_danh_gia,
          tinh_trang: stall.tinh_trang,
          cho: stall.cho
        },
        san_pham: {
          data: products,
          meta: { page: 1, limit: 12, total: products.length, hasNext: false }
        }
      });
    }

    // ─── BUYER: TIME SLOTS ──────────────────────────────────────
    if (pathname === '/api/buyer/time-slots') {
      return sendJson(res, 200, timeSlots);
    }

    // ─── BUYER: CART ────────────────────────────────────────────
    if (pathname === '/api/buyer/cart' || pathname === '/api/buyer/cart/') {
      if (req.method === 'GET') {
        const total = cartItems.reduce((s, it) => s + it.price * it.cart_quantity, 0);
        return sendJson(res, 200, {
          success: true,
          cart_id: 'CART_001',
          total_amount: total,
          items: cartItems
        });
      }
    }

    if (pathname === '/api/buyer/cart/items' && req.method === 'POST') {
      const ingId = j.ingredient_id;
      const stallId = j.stall_id;
      const qty = j.cart_quantity || 1;
      const ing = ingredients.find(i => i.ma_nguyen_lieu === ingId) || ingredients[0];
      const stall = stalls.find(s => s.ma_gian_hang === stallId) || stalls[0];
      const existing = cartItems.find(c => c.ingredient_id === ing.ma_nguyen_lieu && c.stall_id === stall.ma_gian_hang);
      if (existing) {
        existing.cart_quantity += qty;
      } else {
        cartItems.push({
          cart_item_id: 'CI_' + Date.now(),
          ingredient_id: ing.ma_nguyen_lieu,
          ingredient_name: ing.ten_nguyen_lieu,
          stall_id: stall.ma_gian_hang,
          stall_name: stall.ten_gian_hang,
          ma_cho: 'C01',
          cart_quantity: qty,
          price: ing.gia_goc,
          line_total: ing.gia_goc * qty,
          hinh_anh: ing.hinh_anh
        });
      }
      return sendJson(res, 200, { success: true, message: 'Thêm vào giỏ hàng thành công!' });
    }

    if (pathname === '/api/buyer/cart/checkout' && req.method === 'POST') {
      const orderId = 'DH' + (orderIdCounter++);
      const total = cartItems.reduce((s, it) => s + it.price * it.cart_quantity, 0);
      cartItems = []; // Clear cart after checkout
      return sendJson(res, 200, {
        success: true, order_id: orderId, ma_don_hang: orderId,
        tong_tien: total, message: 'Đặt hàng thành công!'
      });
    }

    // DELETE cart item: /api/buyer/cart/{cart_item_id}
    const cartItemMatch = pathname.match(/^\/api\/buyer\/cart\/([^\/]+)$/);
    if (cartItemMatch && req.method === 'DELETE') {
      const itemId = cartItemMatch[1];
      cartItems = cartItems.filter(c => c.cart_item_id !== itemId);
      return sendJson(res, 200, { success: true, message: 'Đã xóa khỏi giỏ hàng' });
    }

    // PUT update cart item qty
    if (cartItemMatch && req.method === 'PUT') {
      const itemId = cartItemMatch[1];
      const item = cartItems.find(c => c.cart_item_id === itemId);
      if (item && j.cart_quantity) {
        item.cart_quantity = j.cart_quantity;
        item.line_total = item.price * item.cart_quantity;
      }
      return sendJson(res, 200, { success: true });
    }

    // ─── BUYER: ORDERS ──────────────────────────────────────────
    if (pathname === '/api/buyer/orders' || pathname === '/api/orders') {
      if (req.method === 'GET') {
        return sendJson(res, 200, { data: orders, meta: meta(orders, 1, 10) });
      }
    }

    const orderDetailMatch = pathname.match(/^\/api\/orders\/([^\/]+)$/) || pathname.match(/^\/api\/buyer\/orders\/([^\/]+)$/);
    if (orderDetailMatch && req.method === 'GET') {
      const id = orderDetailMatch[1];
      const order = orders.find(o => o.order_id === id || o.ma_don_hang === id) || orders[0];
      return sendJson(res, 200, { success: true, data: order });
    }

    if (orderDetailMatch && req.method === 'DELETE') {
      return sendJson(res, 200, { success: true, message: 'Đã huỷ đơn hàng' });
    }

    // ─── SELLER ENDPOINTS ────────────────────────────────────────
    if (pathname === '/api/seller/orders') {
      return sendJson(res, 200, { data: orders, meta: meta(orders, 1, 50) });
    }

    const sellerOrderDetailMatch = pathname.match(/^\/api\/seller\/orders\/([^\/]+)$/);
    if (sellerOrderDetailMatch && req.method === 'PUT') {
      return sendJson(res, 200, { success: true, message: 'Cập nhật trạng thái thành công' });
    }

    if (pathname === '/api/seller/products' || pathname === '/api/seller/nguyen-lieu') {
      return sendJson(res, 200, { data: ingredients.slice(0, 3), meta: meta(ingredients.slice(0, 3)) });
    }

    if (pathname === '/api/seller/revenue') {
      return sendJson(res, 200, {
        success: true,
        data: { today: 1250000, this_week: 8500000, this_month: 34200000, total_orders: 48 }
      });
    }

    if (pathname === '/api/seller/stall/status' && req.method === 'PATCH') {
      return sendJson(res, 200, { success: true, message: 'Cập nhật trạng thái gian hàng thành công' });
    }

    if (pathname === '/api/seller/stall' || pathname === '/api/seller/gian-hang') {
      return sendJson(res, 200, { success: true, data: stalls[0] });
    }

    if (pathname.startsWith('/api/seller/nguyen-lieu') && req.method === 'POST') {
      return sendJson(res, 201, { success: true, message: 'Thêm nguyên liệu thành công' });
    }

    if (pathname.startsWith('/api/seller/nguyen-lieu') && req.method === 'PUT') {
      return sendJson(res, 200, { success: true, message: 'Cập nhật nguyên liệu thành công' });
    }

    if (pathname.startsWith('/api/seller/nguyen-lieu') && req.method === 'DELETE') {
      return sendJson(res, 200, { success: true, message: 'Xóa nguyên liệu thành công' });
    }

    if (pathname === '/api/seller/nhom-nguyen-lieu') {
      return sendJson(res, 200, { data: categories, meta: meta(categories) });
    }

    if (pathname === '/api/seller/reviews') {
      return sendJson(res, 200, {
        data: [
          { ma_danh_gia: 'DG001', ten_nguoi_mua: 'Nguyễn Văn A', noi_dung: 'Thịt tươi ngon lắm!', so_sao: 5, ngay_tao: '2026-10-20' },
          { ma_danh_gia: 'DG002', ten_nguoi_mua: 'Trần Thị B', noi_dung: 'Giao hàng nhanh, đóng gói cẩn thận', so_sao: 4, ngay_tao: '2026-10-18' }
        ],
        meta: { page: 1, limit: 10, total: 2, hasNext: false }
      });
    }

    // ─── MARKET MANAGER ENDPOINTS ────────────────────────────────
    if (pathname === '/api/market-manager/market') {
      return sendJson(res, 200, {
        success: true,
        data: {
          market_id: 'C01', ma_cho: 'C01',
          market_name: 'Chợ Bến Thành', ten_cho: 'Chợ Bến Thành',
          address: 'Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
          dia_chi: 'Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
          total_stalls: 120, so_gian_hang: 120,
          active_stalls: 98, so_gian_hang_hoat_dong: 98,
          manager_name: 'Ban Quản Lý Chợ Bến Thành',
          phone: '028 3822 0012', so_dien_thoai: '028 3822 0012',
          open_time: '06:00', close_time: '19:00'
        }
      });
    }

    if (pathname === '/api/market-manager/map') {
      return sendJson(res, 200, {
        success: true,
        data: {
          market_id: 'C01', ma_cho: 'C01',
          zones: [
            { zone_id: 'A', ma_khu_vuc: 'A', zone_name: 'Khu A - Thịt tươi', ten_khu_vuc: 'Khu A - Thịt tươi', total_stalls: 30, stalls: stalls.slice(0,1) },
            { zone_id: 'B', ma_khu_vuc: 'B', zone_name: 'Khu B - Rau củ quả', ten_khu_vuc: 'Khu B - Rau củ quả', total_stalls: 40, stalls: stalls.slice(1,2) },
            { zone_id: 'C', ma_khu_vuc: 'C', zone_name: 'Khu C - Hải sản', ten_khu_vuc: 'Khu C - Hải sản', total_stalls: 30, stalls: stalls.slice(2,3) }
          ]
        }
      });
    }

    if (pathname === '/api/market-manager/sellers') {
      return sendJson(res, 200, { data: sellersList, meta: meta(sellersList) });
    }

    if (pathname === '/api/market-manager/users') {
      return sendJson(res, 200, { data: sellersList, meta: meta(sellersList) });
    }

    if (pathname.startsWith('/api/market-manager/stalls') && req.method === 'PUT') {
      return sendJson(res, 200, { success: true, message: 'Cập nhật gian hàng thành công' });
    }

    // ─── SEARCH ──────────────────────────────────────────────────
    if (pathname === '/api/buyer/search') {
      const keyword = q.q || q.keyword || q.search || '';
      const ingResults = ingredients.filter(i => i.ten_nguyen_lieu.toLowerCase().includes(keyword.toLowerCase()));
      const stallResults = stalls.filter(s => s.ten_gian_hang.toLowerCase().includes(keyword.toLowerCase()));
      return sendJson(res, 200, { success: true, nguyen_lieu: ingResults, gian_hang: stallResults });
    }

    // ─── USER PROFILE ────────────────────────────────────────────
    if (pathname === '/api/auth/profile' || pathname === '/api/user/profile') {
      if (req.method === 'PUT' || req.method === 'PATCH') {
        return sendJson(res, 200, { success: true, message: 'Cập nhật hồ sơ thành công' });
      }
      return sendJson(res, 200, { success: true, data: users.nguoimua });
    }

    // ─── CATCH-ALL ───────────────────────────────────────────────
    console.log(`  ⚠️  [UNMATCHED] ${req.method} ${pathname}`);
    return sendJson(res, 200, { success: true, data: [], message: 'OK (mock fallback)' });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n🚀 ═══════════════════════════════════════════');
  console.log(`   DNGO Local Mock Backend chạy tại port ${PORT}`);
  console.log(`   http://localhost:${PORT}/api`);
  console.log('═══════════════════════════════════════════\n');
  console.log('📋 Tài khoản demo:');
  console.log('   nguoimua / (bất kỳ mật khẩu) → Người mua');
  console.log('   nguoiban / (bất kỳ mật khẩu) → Người bán');
  console.log('   admin    / (bất kỳ mật khẩu) → Quản lý chợ\n');
});
