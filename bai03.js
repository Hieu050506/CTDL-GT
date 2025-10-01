// Bài 3: Chương trình quản lý điểm sinh viên 

// Mảng lưu trữ thông tin sinh viên
let danhSachSinhVien = [];
// Mảng lưu trữ thông tin điểm học phần
let danhSachDiem = [];

// Class định nghĩa thông tin sinh viên   
class SinhVien {
    constructor(maSV, hoTen, namSinh, gioiTinh, maLop, diaChi) {
        this.maSV = maSV;
        this.hoTen = hoTen;
        this.namSinh = namSinh;
        this.gioiTinh = gioiTinh;
        this.maLop = maLop;
        this.diaChi = diaChi;
    }
}

// Class định nghĩa thông tin điểm học phần  
class DiemHocPhan {
    constructor(maSV, maHP, tenHP, soTC, diemHP) {
        this.maSV = maSV;
        this.maHP = maHP;
        this.tenHP = tenHP;
        this.soTC = soTC;
        this.diemHP = diemHP;
    }
}

// Hàm hiển thị menu chính
function hienThiMenu() {
    console.log('\n========== CHƯƠNG TRÌNH QUẢN LÝ ĐIỂM SINH VIÊN ==========');
    console.log('a. Nhập thông tin sinh viên');
    console.log('b. Nhập điểm học phần');
    console.log('c. Hiển thị thông tin điểm sinh viên');
    console.log('d. Hiển thị điểm trung bình chung');
    console.log('e. Hiển thị sinh viên đủ điều kiện học bổng');
    console.log('f. Hiển thị sinh viên có điểm cao nhất');
    console.log('0. Thoát chương trình');
    console.log('======================================================');
}

// a. Hàm nhập thông tin sinh viên
const nhapThongTinSinhVien = () => {
    console.log('\n--- NHẬP THÔNG TIN SINH VIÊN ---');
    
    const maSV = prompt('Nhập mã sinh viên:');
    if (!maSV) {
        alert('Mã sinh viên không được để trống!');
        return;
    }
    
    // Kiểm tra mã sinh viên đã tồn tại chưa
    const sinhVienTonTai = danhSachSinhVien.find(sv => sv.maSV === maSV);
    if (sinhVienTonTai) {
        alert('Mã sinh viên đã tồn tại!');
        return;
    }
    
    const hoTen = prompt('Nhập họ và tên:');
    if (!hoTen) {
        alert('Họ tên không được để trống!');
        return;
    }
    
    const namSinhStr = prompt('Nhập năm sinh:');
    const namSinh = parseInt(namSinhStr);
    
    if (isNaN(namSinh) || namSinh < 1900 || namSinh > 2010) {
        alert('Năm sinh không hợp lệ!');
        return;
    }
    
    let gioiTinh;
    do {
        gioiTinh = prompt('Nhập giới tính (Nam/Nữ):');
        if (gioiTinh !== 'Nam' && gioiTinh !== 'Nữ') {
            alert('Giới tính chỉ được nhập Nam hoặc Nữ');
        }
    } while (gioiTinh !== 'Nam' && gioiTinh !== 'Nữ');
    
    const maLop = prompt('Nhập mã lớp:');
    const diaChi = prompt('Nhập địa chỉ:');
    
    // Tạo đối tượng sinh viên mới
    const sinhVienMoi = new SinhVien(maSV, hoTen, namSinh, gioiTinh, maLop, diaChi);
    danhSachSinhVien.push(sinhVienMoi);
    
    alert('Đã thêm sinh viên thành công!');
    console.log('Danh sách sinh viên hiện tại:', danhSachSinhVien);
}

// b. Hàm nhập điểm học phần
const nhapDiemHocPhan = () => {
    console.log('\n--- NHẬP ĐIỂM HỌC PHẦN ---');
    
    if (danhSachSinhVien.length === 0) {
        alert('Chưa có sinh viên nào trong danh sách!');
        return;
    }
    
    console.log('\nDanh sách sinh viên:');
    danhSachSinhVien.forEach((sv, index) => {
        console.log(`${index + 1}. ${sv.maSV} - ${sv.hoTen}`);
    });
    
    const maSV = prompt('Nhập mã sinh viên:');
    
    // Kiểm tra sinh viên có tồn tại không
    const sinhVien = danhSachSinhVien.find(sv => sv.maSV === maSV);
    if (!sinhVien) {
        alert('Không tìm thấy sinh viên với mã này!');
        return;
    }
    
    const maHP = prompt('Nhập mã học phần:');
    
    // Kiểm tra học phần đã được nhập điểm chưa
    const diemTonTai = danhSachDiem.find(d => d.maSV === maSV && d.maHP === maHP);
    if (diemTonTai) {
        alert('Học phần này đã được nhập điểm cho sinh viên này!');
        return;
    }
    
    const tenHP = prompt('Nhập tên học phần:');
    
    const soTCStr = prompt('Nhập số tín chỉ:');
    const soTC = parseInt(soTCStr);
    
    if (isNaN(soTC) || soTC <= 0) {
        alert('Số tín chỉ không hợp lệ!');
        return;
    }
    
    const diemHPStr = prompt('Nhập điểm học phần (0-10):');
    const diemHP = parseFloat(diemHPStr);
    
    if (isNaN(diemHP) || diemHP < 0 || diemHP > 10) {
        alert('Điểm học phần không hợp lệ!');
        return;
    }
    
    // Tạo đối tượng điểm học phần mới
    const diemMoi = new DiemHocPhan(maSV, maHP, tenHP, soTC, diemHP);
    danhSachDiem.push(diemMoi);
    
    alert('Đã thêm điểm học phần thành công!');
    console.log('Danh sách điểm hiện tại:', danhSachDiem);
}

// c. Hàm hiển thị thông tin điểm sinh viên
const hienThiDiemSinhVien = () => {
    console.log('\n--- THÔNG TIN ĐIỂM SINH VIÊN ---');
    
    if (danhSachSinhVien.length === 0) {
        console.log('Chưa có sinh viên nào trong danh sách!');
        return;
    }
    
    if (danhSachDiem.length === 0) {
        console.log('Chưa có điểm nào được nhập!');
        return;
    }
    

    console.log('\n' + '='.repeat(120));
    console.log('| Mã SV    | Họ và tên           | Mã HP    | Tên học phần              | Tín chỉ | Điểm HP |');
    console.log('='.repeat(120));
    
    danhSachSinhVien.forEach(sv => {
        const diemCuaSinhVien = danhSachDiem.filter(d => d.maSV === sv.maSV);
        
        if (diemCuaSinhVien.length > 0) {
            diemCuaSinhVien.forEach((diem, index) => {
                if (index === 0) {
                    console.log(`| ${sv.maSV.padEnd(8)} | ${sv.hoTen.padEnd(19)} | ${diem.maHP.padEnd(8)} | ${diem.tenHP.padEnd(25)} | ${diem.soTC.toString().padEnd(7)} | ${diem.diemHP.toFixed(1).padEnd(7)} |`);
                } else {
                    console.log(`| ${' '.padEnd(8)} | ${' '.padEnd(19)} | ${diem.maHP.padEnd(8)} | ${diem.tenHP.padEnd(25)} | ${diem.soTC.toString().padEnd(7)} | ${diem.diemHP.toFixed(1).padEnd(7)} |`);
                }
            });
            console.log('-'.repeat(120));
        }
    });
}

// d. Hàm tính và hiển thị điểm trung bình chung
const hienThiDiemTrungBinh = () => {
    console.log('\n--- ĐIỂM TRUNG BÌNH CHUNG CỦA SINH VIÊN ---');
    if (danhSachSinhVien.length === 0) {
        console.log('Chưa có sinh viên nào trong danh sách!');
        return;
    }
    if (danhSachDiem.length === 0) {
        console.log('Chưa có điểm nào được nhập!');
        return;
    }
    console.log('\n' + '='.repeat(100));
    console.log('| STT | Mã SV    | Họ và tên           | Giới tính | Lớp      | Điểm TBC |');
    console.log('='.repeat(100));
    danhSachSinhVien.forEach((sv, index) => {
        const diemCuaSinhVien = danhSachDiem.filter(d => d.maSV === sv.maSV);
        if (diemCuaSinhVien.length > 0) {
            let tongDiemTinChi = 0;
            let tongTinChi = 0;
            diemCuaSinhVien.forEach(diem => {
                tongDiemTinChi += diem.diemHP * diem.soTC;
                tongTinChi += diem.soTC;
            });

            const diemTBC = tongTinChi > 0 ? tongDiemTinChi / tongTinChi : 0;

            console.log(`| ${(index + 1).toString().padEnd(3)} | ${sv.maSV.padEnd(8)} | ${sv.hoTen.padEnd(19)} | ${sv.gioiTinh.padEnd(9)} | ${sv.maLop.padEnd(8)} | ${diemTBC.toFixed(2).padEnd(8)} |`);
        }
    });
    console.log('='.repeat(100));
}

// e. Hàm hiển thị sinh viên đủ điều kiện học bổng
const hienThiSinhVienHocBong = () => {
    console.log('\n--- SINH VIÊN ĐỦ ĐIỀU KIỆN HỌC BỔNG ---');
    console.log('(Không có học phần nào < 5 điểm và điểm TB chung >= 7)');
    
    if (danhSachSinhVien.length === 0) {
        console.log('Chưa có sinh viên nào trong danh sách!');
        return;
    }
    
    const sinhVienHocBong = [];
    
    danhSachSinhVien.forEach(sv => {
        const diemCuaSinhVien = danhSachDiem.filter(d => d.maSV === sv.maSV);
        
        if (diemCuaSinhVien.length > 0) {
            // Kiểm tra có học phần nào < 5 điểm không
            const coDiemDuoi5 = diemCuaSinhVien.some(diem => diem.diemHP < 5);
            
            if (!coDiemDuoi5) {
                // Tính điểm TBC
                let tongDiemTinChi = 0;
                let tongTinChi = 0;
                
                diemCuaSinhVien.forEach(diem => {
                    tongDiemTinChi += diem.diemHP * diem.soTC;
                    tongTinChi += diem.soTC;
                });
                
                const diemTBC = tongTinChi > 0 ? tongDiemTinChi / tongTinChi : 0;
                
                if (diemTBC >= 7) {
                    sinhVienHocBong.push({
                        sinhVien: sv,
                        diemTBC: diemTBC,
                        tongTinChi: tongTinChi
                    });
                }
            }
        }
    });
    
    if (sinhVienHocBong.length === 0) {
        console.log('Không có sinh viên nào đủ điều kiện nhận học bổng!');
        return;
    }
    
    console.log('\n' + '='.repeat(100));
    console.log('| STT | Mã SV    | Họ và tên           | Giới tính | Lớp      | Điểm TBC |');
    console.log('='.repeat(100));
    
    sinhVienHocBong.forEach((item, index) => {
        const sv = item.sinhVien;
        console.log(`| ${(index + 1).toString().padEnd(3)} | ${sv.maSV.padEnd(8)} | ${sv.hoTen.padEnd(19)} | ${sv.gioiTinh.padEnd(9)} | ${sv.maLop.padEnd(8)} | ${item.diemTBC.toFixed(2).padEnd(8)} |`);
    });
    
    console.log('='.repeat(100));
    console.log(`Tổng cộng: ${sinhVienHocBong.length} sinh viên đủ điều kiện nhận học bổng`);
}
// f. Hàm hiển thị sinh viên có điểm trung bình cao nhất
const hienThiSinhVienDiemCaoNhat = () => {
    console.log('\n--- SINH VIÊN CÓ ĐIỂM TRUNG BÌNH CAO NHẤT ---');
    
    if (danhSachSinhVien.length === 0) {
        console.log('Chưa có sinh viên nào trong danh sách!');
        return;
    }
    
    let sinhVienDiemCaoNhat = [];
    let diemCaoNhat = -1;
    
    danhSachSinhVien.forEach(sv => {
        const diemCuaSinhVien = danhSachDiem.filter(d => d.maSV === sv.maSV);
        
        if (diemCuaSinhVien.length > 0) {
            let tongDiemTinChi = 0;
            let tongTinChi = 0;
            
            diemCuaSinhVien.forEach(diem => {
                tongDiemTinChi += diem.diemHP * diem.soTC;
                tongTinChi += diem.soTC;
            });
            
            const diemTBC = tongTinChi > 0 ? tongDiemTinChi / tongTinChi : 0;
            
            if (diemTBC > diemCaoNhat) {
                diemCaoNhat = diemTBC;
                sinhVienDiemCaoNhat = [{
                    sinhVien: sv,
                    diemTBC: diemTBC,
                    tongTinChi: tongTinChi
                }];
            } else if (diemTBC === diemCaoNhat) {
                sinhVienDiemCaoNhat.push({
                    sinhVien: sv,
                    diemTBC: diemTBC,
                    tongTinChi: tongTinChi
                });
            }
        }
    });
    
    if (sinhVienDiemCaoNhat.length === 0) {
        console.log('Chưa có sinh viên nào có điểm!');
        return;
    }
    
    console.log('\n' + '='.repeat(120));
    console.log('| Mã SV    | Họ và tên           | Năm sinh | Giới tính | Lớp      | Địa chỉ       | Điểm TBC |');
    console.log('='.repeat(120));
    
    sinhVienDiemCaoNhat.forEach(item => {
        const sv = item.sinhVien;
        console.log(`| ${sv.maSV.padEnd(8)} | ${sv.hoTen.padEnd(19)} | ${sv.namSinh.toString().padEnd(8)} | ${sv.gioiTinh.padEnd(9)} | ${sv.maLop.padEnd(8)} | ${sv.diaChi.padEnd(13)} | ${item.diemTBC.toFixed(2).padEnd(8)} |`);
    });
    
    console.log('='.repeat(120));
    
    if (sinhVienDiemCaoNhat.length === 1) {
        console.log(`Sinh viên có điểm trung bình cao nhất: ${diemCaoNhat.toFixed(2)}`);
    } else {
        console.log(`${sinhVienDiemCaoNhat.length} sinh viên có điểm trung bình cao nhất: ${diemCaoNhat.toFixed(2)}`);
    }
}

// Hàm chính để chạy chương trình
const main = () => {
    console.log('Chào mừng bạn đến với chương trình quản lý điểm sinh viên!');
    
    let luaChon;
    do {
        hienThiMenu();
        luaChon = prompt('Nhập lựa chọn của bạn:');
        
        switch (luaChon) {
            case 'a':
                nhapThongTinSinhVien();
                break;
            case 'b':
                nhapDiemHocPhan();
                break;
            case 'c':
                hienThiDiemSinhVien();
                break;
            case 'd':
                hienThiDiemTrungBinh();
                break;
            case 'e':
                hienThiSinhVienHocBong();
                break;
            case 'f':
                hienThiSinhVienDiemCaoNhat();
                break;
            case '0':
                console.log('Cảm ơn bạn đã sử dụng chương trình!');
                break;
            default:
                alert('Lựa chọn không hợp lệ! Vui lòng chọn lại.');
        }
        
    } while (luaChon !== '0');
}
// Chạy chương trình khi trang web được tải
window.onload = function() {
    main();
};