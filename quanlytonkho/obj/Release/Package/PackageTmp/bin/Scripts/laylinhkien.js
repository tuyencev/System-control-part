window.onload = function () {
    $("#input").focus();
};
$(document).ready(function () {

    $("#txtNguoithuchien").val(localStorage.getItem("NguoiThucHien") || "");
    $("#txtmodel").val(localStorage.getItem("Model") || "");
    $("#txtthitruong").val(localStorage.getItem("ThiTruong") || "");
    $("#input").focus();

    var qmnv = new Audio("/audio/quetmanhanvien.wav");
    var loiketnoi = new Audio("/audio/loiketnoi.wav");

    let soluongxuat = 0;

    var malk = "";
    var sl = "";


    var step = 1;
    var titleElement = document.getElementById("txtTitle");
    titleElement.innerHTML =
        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ NGƯỜI THAO TÁC " + step;


    if ($("#txtNguoithuchien").val() != "" && $("#txtmodel").val() != "" && $("#txtthitruong").val() != "") {
        step = 4;
        titleElement.innerHTML =
            "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ LINH KIỆN " + step;
        qmnv = new Audio("/audio/quetmalinhkien.wav");
        qmnv.play();
    }
    function LUU_LOG(user, result, noidung) {

        $.ajax({
            url: "/home/SAVE_LOG",
            type: "POST",
            data: {
                USER: user, RESULT: result, NOIDUNG: noidung
            },
            success: function (result) {

            },
            error: function () {
                loiketnoi.play();
                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                $("#input").focus();
                $("#input").val("");

                step_doitt = 1;
            }
        });
    }

    $("#btnDoiNguoi").on("click", function () {
        // Clear các input
        $("#txtNguoithuchien").val("");
        $("#txtmodel").val("");
        $("#txtthitruong").val("");
        $("#txtMalinhkien").val("");
        $("#txtTenlinhkien").val("");
        $("#txtTonkho").val("");
        $("#txtSoluongxuat").val("");
        $("#txtLotno").val("");

        // Xóa dữ liệu localStorage
        localStorage.removeItem("NguoiThucHien");
        localStorage.removeItem("Model");
        localStorage.removeItem("ThiTruong");

        // Reset bước
        step = 1;
        $("#input").val("").focus();
        titleElement.innerHTML = "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ NGƯỜI THAO TÁC " + step;
    });
    let isEnterPressed = false;
    $("#input").on('keydown', function (e) {
        if (e.keyCode === 13 && !isEnterPressed) {
            isEnterPressed = true;
            var inputValue = $(this).val();

            switch (step) {
                case 1:
                    {
                        $.ajax({
                            url: "/home/CheckingOP",
                            type: "GET",
                            data: { id: inputValue },
                            success: function (result) {
                                if (result.success) {
                                    var qmvt = new Audio("/audio/quetmanhanvien.wav");
                                    qmvt.play();

                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MODEL " + step;
                                    $("#txtNguoithuchien").val(
                                        result.data.toUpperCase()
                                    );
                                    localStorage.setItem("NguoiThucHien", result.data.toUpperCase());
                                    $("#input").val("");
                                    $("#input").focus();
                                    step = 2;

                                } else {
                                    var smnv = new Audio("/audio/saimanv.wav");
                                    smnv.play();
                                    Swal.fire("Sai mã nhân viên!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step = 1;
                                }
                            },
                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step = 1;
                            },
                        });
                        break;
                    }
                case 2:
                    {

                        $.ajax({
                            url: "/home/Checkmodel",
                            type: "GET",
                            data: { model: inputValue },
                            success: function (result) {
                                if (result.success) {
                                    var qmvttv = new Audio(
                                        "/audio/quetmathitruong.wav"
                                    );
                                    qmvttv.play();

                                    $("#txtmodel").val(result.data);
                                    localStorage.setItem("Model", result.data);
                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT THỊ TRƯỜNG " + step;
                                    $("#input").val("");
                                    $("#input").focus();
                                    step = 3;
                                } else {
                                    var smvt = new Audio("/audio/saimodel.wav");
                                    smvt.play();
                                    Swal.fire("Model không tồn tại!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step = 2;
                                }
                            },
                            error: function () {
                                var sddmvt = new Audio("/audio/saidinhdangmavitri.wav");
                                sddmvt.play();
                                Swal.fire({
                                    title: "Loi ket noi",
                                    text: inputValue,
                                    icon: "error",
                                    allowOutsideClick: false,   // Không cho click ra ngoài để tắt
                                    allowEscapeKey: false       // Không cho bấm Esc để tắt
                                }).then(() => {
                                    $("#input").val("");
                                    $("#input").focus();
                                });

                                e.preventDefault();

                                step = 2;
                                return;


                            },
                        });
                        break;
                    }
                case 3:
                    {
                        $.ajax({
                            url: "/home/checkthitruong",
                            type: "Get",
                            data: { thitruong: inputValue },
                            success: function (result) {

                                console.log("Step3" + result.data);

                                if (result.data == "khongtontai") {
                                    var smvt = new Audio("/audio/saimathitruong.wav");
                                    smvt.play();
                                    Swal.fire("thi truong không tồn tại!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step = 3;
                                 
                                }
                                else {
                                    var data = result.data;
                                    var qmlk = new Audio(
                                        "/audio/quetmalinhkien.wav"
                                    );
                                    qmlk.play();
                                    $("#txtthitruong").val(result.data);
                                    localStorage.setItem("ThiTruong", result.data);
                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MA LK " + step;
                                    $("#input").val("");
                                    $("#input").focus();
                                    step = 4;
                                    localStorage.setItem("step", step);

                                }
                            },

                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step = 3;
                            },
                        });
                        break;
                    }
                case 4:
                    {
                        if (inputValue.length > 2) {

                            var model_ = $("#txtmodel").val();
                            var des = $("#txtthitruong").val();

                            $.ajax({
                                url: "/home/Checkmalinhkien",
                                type: "Get",
                                data: {
                                    qrcode: inputValue, model: model_, thitruong: des
                                },
                                success: function (result) {
                                    if (result.data == "kho_none") {
                                        Swal.fire({
                                            title: "Trong kho khong co ma lk nay",
                                            text: inputValue,
                                            icon: "error",
                                            allowOutsideClick: false,   // Không cho click ra ngoài để tắt
                                            allowEscapeKey: false       // Không cho bấm Esc để tắt
                                        }).then(() => {
                                            $("#input").val("");
                                            $("#input").focus();
                                            step = 4;
                                        });
                                        e.preventDefault();
                                        LUU_LOG($("#txtNguoithuchien").val(), inputValue, "ton kho khong co ma nay");
                                        step = 4;

                                    }
                                     else if  (result.data == "malk_khongdung") {
                                        Swal.fire(
                                            {
                                                title: "Trong kho khong co ma lk nay",
                                                text: inputValue,
                                                icon: "error",
                                                allowOutsideClick: false,   // Không cho click ra ngoài để tắt
                                                allowEscapeKey: false       // Không cho bấm Esc để tắt
                                            }).then(() => {
                                                $("#input").val("");
                                                $("#input").focus();
                                                step = 4;
                                            });

                                        e.preventDefault();

                                        LUU_LOG($("#txtNguoithuchien").val(), inputValue, "ma lk co trong list " + "model_" + $("#txtmodel").val() + "__ thitruong_" + $("#txtthitruong").val());

                                       
                                    }
                                    else
                                    {

                                        var qmsl = new Audio(
                                            "/audio/quetsoluong.wav"
                                        );
                                        qmsl.play();

                                        $("#txtMalinhkien").val(result.data.lk);
                                        $("#txtTenlinhkien").val(result.data.ten);
                                        $("#txtTonkho").val(result.data.kho);

                                        titleElement.innerHTML =
                                            "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT SỐ LƯỢNG LẤY " + step;
                                        $("#input").val("");
                                        $("#input").focus();
                                        step = 5;
                                    }
                                },
                                error: function () {
                                    loiketnoi.play();
                                    Swal.fire("Lỗi kêt nối máy chủ!", "", "error");

                                    step = 4;
                                },
                            });
                        }

                        else {
                            LUU_LOG($("#txtNguoithuchien").val(), inputValue, "QRcode nhap khong co du lieu  " + "model_" + $("#txtmodel").val() + "__ thitruong_" + $("#txtthitruong").val());

                            Swal.fire({
                                title: "QRcode nhap khong co du lieu!",
                                text: inputValue,
                                icon: "error",
                                allowOutsideClick: false,   // Không cho click ra ngoài để tắt
                                allowEscapeKey: false       // Không cho bấm Esc để tắt
                            }).then(() => {

                            });
                            e.preventDefault();
                            $("#input").val("");
                            $("#input").focus();
                            step = 4;
                        }
                        break;
                    }
                case 5:
                    {
                        let arr = inputValue.split('/');
                        let soluongxuat = arr.length;
                        malk = arr[0];
                        if (soluongxuat >= 2) {
                            sl = arr[1];
                            if (malk == $("#txtMalinhkien").val()) {

                                $("#txtSoluongxuat").val(sl);
                                $("#input").val("");
                                $("#input").focus();
                                $.ajax({
                                    url: "/HOME/Final",
                                    type: "POST",
                                    data: {
                                        partno: $("#txtMalinhkien").val(), so_luong: $("#txtSoluongxuat").val(), nguoidung: localStorage.getItem("NguoiThucHien"), model: $("#txtmodel").val(), thitruong: $("#txtthitruong").val()

                                    },
                                    success: function (result) {
                                        if (result.success) {

                                            LUU_LOG($("#txtNguoithuchien").val(), inputValue, "lay thanh cong linh kien " + "model_" + $("#txtmodel").val() + "__ thitruong_" + $("#txtthitruong").val() + "__ Soluong_" + $("#txtSoluongxuat").val());
                                            var tc = new Audio("/audio/thanhcong.wav");
                                            tc.play();

                                            window.location.reload();
                                            step = 4;
                                        } else {
                                            loiketnoi.play();
                                            Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                            $("#input").val("");
                                            $("#input").focus();
                                            step = 5;
                                        }
                                    },
                                    error: function () {
                                        loiketnoi.play();
                                        Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                        $("#input").val("");
                                        $("#input").focus();
                                        step = 5;
                                    },
                                });
                            }
                            else {
                                Swal.fire("Mã linh kiện ở hộp và box không trùng nhau", inputValue, "error");
                                $("#input").val("");
                                $("#input").focus();
                                step = 5;
                            }
                        }
                        else {
                            malk = inputValue;
                            if (malk == $("#txtMalinhkien").val()) {
                                $("#input").val("");
                                $("#input").focus();


                                var sll = new Audio(
                                    "/audio/nhapsoluonglay.wav"
                                );
                                sll.play();

                                titleElement.innerHTML =
                                    "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> NHẬP SỐ LƯỢNG LẤY ";
                                step = 7;
                                break;
                            }
                            else {
                                Swal.fire("Mã linh kiện ở hộp và box không trùng nhau", inputValue, "error");
                                $("#input").val("");
                                $("#input").focus();
                                step = 5;
                            }
                        }
                        break;
                    }

                case 7:
                    {
                        $("#txtSoluongxuat").val(inputValue);
                        $("#input").val("");
                        $("#input").focus();
                        if (inputValue != "") {
                            $.ajax({
                                url: "/HOME/Final",
                                type: "POST",
                                data: {
                                    partno: $("#txtMalinhkien").val(), so_luong: $("#txtSoluongxuat").val(), nguoidung: localStorage.getItem("NguoiThucHien"), model: $("#txtmodel").val(), thitruong: $("#txtthitruong").val()
                                },

                                success: function (result) {
                                    if (result.success) {

                                        LUU_LOG($("#txtNguoithuchien").val(), inputValue, "lay thanh cong linh kien (nhap tay so luong) " + "model_" + $("#txtmodel").val() + "__ thitruong_ " + $("#txtthitruong").val() + "__Soluong_ " + $("#txtSoluongxuat").val());

                                        var tc = new Audio("/audio/thanhcong.wav");
                                        tc.play();

                                        window.location.reload();
                                    } else {
                                        loiketnoi.play();
                                        Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                        $("#input").val("");
                                        $("#input").focus();
                                        step = 7;
                                    }
                                },
                                error: function () {
                                    loiketnoi.play();
                                    Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step = 7;
                                },
                            });

                        }

                        break;
                    }
                default:
            }
            setTimeout(() => {
                isEnterPressed = false;
            }, 400);
        }

    });
});