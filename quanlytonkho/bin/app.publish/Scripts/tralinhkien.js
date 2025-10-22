window.onload = function () {
    $("#input").focus();
};
$(document).ready(function () {

    $("#txtNguoithuchien").val(localStorage.getItem("NguoiThucHien") || "");
   
    var qmnv = new Audio("/audio/quetmanhanvien.wav");
    var loiketnoi = new Audio("/audio/loiketnoi.wav");

    let soluongxuat=0;

    var malk = "";
    var sl = "";
   

    var step_tra = 1;
    var titleElement = document.getElementById("txtTitle");
    titleElement.innerHTML =
        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ NGƯỜI THAO TÁC ";

   
    if ($("#txtNguoithuchien").val() !="") {
        step_tra = 2;
        titleElement.innerHTML =
            "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ LINH KIỆN ";
         qmnv = new Audio("/audio/quetmalinhkien.wav");
    }

    qmnv.play();

    $("#btnDoiNguoi").on("click", function () {
        // Clear các input
        $("#txtNguoithuchien").val("");
      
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
        step_tra = 1;
        $("#input").val("").focus();
        titleElement.innerHTML = "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ NGƯỜI THAO TÁC ";
    });

    $("#input").keydown(function (e) {
        if (e.keyCode === 13)
        {
            var inputValue = $(this).val();

            switch (step_tra) {
                case 1:
                    {
                        $.ajax({
                            url: "/home/CheckingOP",
                            type: "GET",
                            data: { id: inputValue },
                            success: function (result) {
                                if (result.success) {
                                    var qmvt = new Audio("/audio/quetmalinhkien.wav");
                                    qmvt.play();
                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ LINH KIỆN ";
                                    $("#txtNguoithuchien").val(
                                        result.data.toUpperCase()
                                    );
                                    localStorage.setItem("NguoiThucHien", result.data.toUpperCase());

                                    $("#input").val("");
                                    $("#input").focus();
                                    step_tra = 2;
                                } else {
                                    var smnv = new Audio("/audio/saimanv.wav");
                                    smnv.play();
                                    Swal.fire("Sai mã nhân viên!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_tra = 1;
                                }
                            },
                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step_tra = 1;
                            },
                        });
                        break;
                    }
                case 2:
                    {
                        $.ajax({
                            url: "/home/Checkmalinhkientra",
                            type: "Get",
                            data: {
                                qrcode: inputValue
                            },
                            success: function (result) {
                                if (result.success) {
                                    console.log(result.data);


                                    $("#txtMalinhkien").val(result.data.lk);
                                    $("#txtTenlinhkien").val(result.data.ten);
                                    $("#txtTonkho").val(result.data.kho);

                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ HỘP ";
                                    $("#input").val("");
                                    $("#input").focus();
                                    var qmsl = new Audio(
                                        "/audio/quetmahop.wav"
                                    );
                                    qmsl.play();
                                    step_tra = 3;

                                }
                                else {
                                    if (result.data == "kho_none") {
                                        Swal.fire("Tồn kho không có mã LK này", inputValue, "error");
                                        $("#input").val("");
                                        $("#input").focus();
                                        step_tra = 2;
                                    }
                                    else {
                                        Swal.fire("Thị trường không có Mã LK này", inputValue, "error");
                                        $("#input").val("");
                                        $("#input").focus();
                                        step_tra = 2;
                                    }


                                }
                            },
                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step_tra = 2;
                            },
                        });
                        break;
                    }
                case 3:
                    {

                        let arr = inputValue.split('/');
                        let soluongxuattra = arr.length;
                        malk = arr[0];

                        if (malk == $("#txtMalinhkien").val()) {


                            $("#input").val("");
                            $("#txtmahop").val(malk);
                            $("#input").focus();
                            titleElement.innerHTML =
                                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> NHẬP SỐ LƯỢNG TRẢ ";
                            var qmht = new Audio(
                                "/audio/quetsoluongtra.wav"
                            );
                            qmht.play();
                            step_tra = 4;
                            break;

                        }
                        else {
                            Swal.fire("Mã linh kiện ở hộp và box không trùng nhau", inputValue, "error");
                            $("#input").val("");
                            $("#input").focus();
                            step_tra = 3;
                        }
                        break;
                    }
                case 4:
                    {
                        $("#txtSoluongtra").val(inputValue);
                        $("#input").val("");
                        $("#input").focus();

                        if (inputValue=!"") {

                            $.ajax({
                                url: "/HOME/Finaltralinhkien",
                                type: "POST",
                                data: {
                                    partno: $("#txtMalinhkien").val(), so_luong: $("#txtSoluongtra").val(), nguoidung: localStorage.getItem("NguoiThucHien")

                                },

                                success: function (result) {
                                    if (result.success) {
                                        var tc = new Audio("/audio/thanhcong.wav");
                                        tc.play();
                                                window.location.reload();                                     
                                    } else {
                                        loiketnoi.play();
                                        Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                        $("#input").val("");
                                        $("#input").focus();
                                        step_tra = 4;
                                    }
                                },
                                error: function () {
                                    loiketnoi.play();
                                    Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_tra = 4;
                                },
                            });
                        }
                       
                        break;
                    }
              
                default:
            }
        }
    });
});



