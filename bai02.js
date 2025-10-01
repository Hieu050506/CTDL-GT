// Chương trình quản lý thông tin nhân viên - Nhập từ bàn phím
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Danh sách nhân viên sẽ được nhập từ bàn phím
let danhSachNhanVien = [];

// Hàm nhập thông tin một nhân viên
const nhapThongTinNhanVien = () => {
    return new Promise((resolve) => {
        const nhanVien = {};
        
        rl.question('Nhập mã nhân viên: ', (maNV) => {
            nhanVien.maNhanVien = maNV;
            
            rl.question('Nhập họ và tên: ', (hoTen) => {
                nhanVien.hoVaTen = hoTen;
                
                rl.question('Nhập năm sinh: ', (namSinh) => {
                    nhanVien.namSinh = parseInt(namSinh);
                    
                    rl.question('Nhập phòng ban: ', (phongBan) => {
                        nhanVien.phongBan = phongBan;
                        
                        rl.question('Nhập lương cơ bản: ', (luongCB) => {
                            nhanVien.luongCoBan = parseInt(luongCB);
                            
                            rl.question('Nhập thưởng: ', (thuong) => {
                                nhanVien.thuong = parseInt(thuong);
                                nhanVien.thucLinh = nhanVien.luongCoBan + nhanVien.thuong;
                                
                                resolve(nhanVien);
                            });
                        });
                    });
                });
            });
        });
    });
}

// Hàm nhập danh sách nhân viên
const nhapDanhSachNhanVien = () => {
    return new Promise(async (resolve) => {
        rl.question('Nhập số lượng nhân viên: ', async (soLuong) => {
            const n = parseInt(soLuong);
            for (let i = 0; i < n; i++) {
                console.log(`\nNhập thông tin nhân viên thứ ${i + 1}:`);
                const nhanVien = await nhapThongTinNhanVien();
                danhSachNhanVien.push(nhanVien);
            }
            resolve();
        });
    });
}

// a. Tính tổng thực lĩnh tháng của tất cả nhân viên
const tinhTongThucLinh = () => {
    let tongThucLinh = 0;
    for (let nhanVien of danhSachNhanVien) {
        tongThucLinh += nhanVien.thucLinh;
    }
    return tongThucLinh;
}

// b. Tìm nhân viên có lương cơ bản thấp nhất
const timNhanVienLuongThapNhat = () => {
    let luongThapNhat = Math.min(...danhSachNhanVien.map(nv => nv.luongCoBan));
    return danhSachNhanVien.filter(nv => nv.luongCoBan === luongThapNhat);
}

// c. Đếm nhân viên có thưởng >= 1200000
const demNhanVienThuongCao = () => {
    return danhSachNhanVien.filter(nv => nv.thuong >= 1200000).length;
}

// d. Sắp xếp nhân viên theo phòng ban (tăng dần), mã NV (giảm dần)
const sapXepNhanVien = () => {
    return [...danhSachNhanVien].sort((a, b) => {
        if (a.phongBan < b.phongBan) return -1;
        if (a.phongBan > b.phongBan) return 1;
        
        if (a.maNhanVien > b.maNhanVien) return -1;
        if (a.maNhanVien < b.maNhanVien) return 1;
        return 0;
    });
}

// e. Tăng lương 5%
const tangLuong5PhanTram = () => {
    danhSachNhanVien.forEach(nhanVien => {
        nhanVien.luongCoBan = Math.round(nhanVien.luongCoBan * 1.05);
        nhanVien.thucLinh = nhanVien.luongCoBan + nhanVien.thuong;
    });
}

// Hàm in kết quả
const inKetQua = () => {
    console.log("\n=== KẾT QUẢ TÍNH TOÁN ===");
    
    // a. Tổng thực lĩnh
    const tongThucLinh = tinhTongThucLinh();
    console.log(`\na. Tổng thực lĩnh: ${tongThucLinh.toLocaleString('vi-VN')} VNĐ`);
    
    // b. Nhân viên lương thấp nhất
    const nhanVienLuongThap = timNhanVienLuongThapNhat();
    console.log("\nb. Nhân viên có lương cơ bản thấp nhất:");
    nhanVienLuongThap.forEach(nv => {
        console.log(`   ${nv.maNhanVien} - ${nv.hoVaTen} - ${nv.luongCoBan.toLocaleString('vi-VN')} VNĐ`);
    });
    
    // c. Số nhân viên thưởng cao
    const soNVThuongCao = demNhanVienThuongCao();
    console.log(`\nc. Số nhân viên có thưởng >= 1,200,000: ${soNVThuongCao} người`);
    
    // d. Danh sách sắp xếp
    const danhSachSapXep = sapXepNhanVien();
    console.log("\nd. Danh sách nhân viên đã sắp xếp:");
    danhSachSapXep.forEach(nv => {
        console.log(`   ${nv.maNhanVien} - ${nv.hoVaTen} - ${nv.phongBan} - ${nv.thucLinh.toLocaleString('vi-VN')} VNĐ`);
    });
    
    // e. Sau khi tăng lương 5%
    console.log("\ne. Trước khi tăng lương:");
    danhSachNhanVien.forEach(nv => {
        console.log(`   ${nv.maNhanVien} - Lương CB: ${nv.luongCoBan.toLocaleString('vi-VN')} VNĐ`);
    });
    
    tangLuong5PhanTram();
    
    console.log("\n   Sau khi tăng lương 5%:");
    danhSachNhanVien.forEach(nv => {
        console.log(`   ${nv.maNhanVien} - Lương CB: ${nv.luongCoBan.toLocaleString('vi-VN')} VNĐ - Thực lĩnh: ${nv.thucLinh.toLocaleString('vi-VN')} VNĐ`);
    });
    
    const tongMoi = tinhTongThucLinh();
    console.log(`\n   Tổng thực lĩnh mới: ${tongMoi.toLocaleString('vi-VN')} VNĐ`);
}

// Hàm chính
const main = async () => {
    console.log("=== CHƯƠNG TRÌNH QUẢN LÝ NHÂN VIÊN ===");
    
    try {
        await nhapDanhSachNhanVien();
        inKetQua();
    } catch (error) {
        console.log("Có lỗi xảy ra:", error.message);
    } finally {
        rl.close();
    }
}

// Chạy chương trình
main();