window.onload = function () {
    $("#input").focus();
};
$(document).ready(function () {

    $("#txtNguoithuchien").text(localStorage.getItem("NguoiThucHien") || "");
    $("#txtmodel").text(localStorage.getItem("Model") || "");
    $("#txttutt").text(localStorage.getItem("TuThiTruong") || "");
    $("#txtsangtt").text(localStorage.getItem("sangThiTruong") || "");

    var qmnv = new Audio("/audio/quetmanhanvien.wav");
    var loiketnoi = new Audio("/audio/loiketnoi.wav");

    let soluongxuat=0;

    var malk = "";
    var sl = "";
    var slmax = 0;
    var sl_thuve = 0;
    var sl_caplen = 0;
    var bipthuve = 0;
    var bipcaplen = 0;

    var step_doitt = 1;
    var titleElement = document.getElementById("txtTitle");
    titleElement.innerHTML =
        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ NGƯỜI THAO TÁC ";

   
    if ($("#txtNguoithuchien").text() != "" && $("#txtmodel").text() != "" && $("#txttutt").text() != "" && $("#txtsangtt").text() != "") {
        step_doitt = 5;
        titleElement.innerHTML =
            "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT CÔNG ĐOẠN ";
         qmnv = new Audio("/audio/quetmalinhkien.wav");
    }

    qmnv.play();

    $("#btnDoiNguoi").on("click", function () {
        // Clear các input
        $("#txtNguoithuchien").text("");
        $("#txtmodel").text("");
        $("#txttutt").text("");
        $("#txtsangtt").text("");

      

        // Xóa dữ liệu localStorage
        localStorage.removeItem("NguoiThucHien");
        localStorage.removeItem("Model");
        localStorage.removeItem("TuThiTruong");
        localStorage.removeItem("SangThiTruong");

        // Reset bước
        step_doitt = 1;
        $("#input").val("").focus();
        titleElement.innerHTML = "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ NGƯỜI THAO TÁC ";
    });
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
                $("#input").val("");
                $("#input").focus();
                step_doitt = 1;
            }
        });
    }

    function checkLinhKienThuVe(maNhap) {
        // chuẩn hóa mã nhập để so sánh
        let QR = maNhap.split('/');
        let dulieu = QR[0];
        let ma = dulieu.trim().toUpperCase();

        // tìm badge tương ứng theo ID
        let badge = document.querySelector(`#badge_thu_${ma.replace(/\s/g, "")}`);

        if (badge) {
            badge.innerText = "OK";
            badge.classList.remove("badge-warning");
            badge.classList.add("badge-success");
            bipthuve++;
            $("#lkthuve").text(bipthuve + "/" + sl_thuve);
            titleElement.innerHTML =
                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ CẤP LÊN";
            step_doitt = 7;
         
            $("#input").val("");
            $("#input").focus();
            LUU_LOG($("#txtNguoithuchien").text(), "OK", "Đổi thị trường " + $("#txttutt").text() + "sang thị trường " + $("#txtsangtt").text() + maNhap + "");

        } else {

            Swal.fire("Mã không nằm trong danh sách thu về", "", "error");
            $("#input").val("");
            $("#input").focus();
            step_doitt = 6;
            LUU_LOG($("#txtNguoithuchien").text(), "NG", "Đổi thị trường " + $("#txttutt").text() + "sang thị trường " + $("#txtsangtt").text() + " Mã không nằm trong danh sách thu ve " + maNhap + "");

        }
    }

    function checkLinhKiencaplen(maNhap) {
        // chuẩn hóa mã nhập để so sánh
        let QR = maNhap.split('/');
        let dulieu = QR[0];
        let ma = dulieu.trim().toUpperCase();

        // tìm badge tương ứng theo ID
        let badge = document.querySelector(`#badge_cap_${ma.replace(/\s/g, "")}`);

        if (badge) {
            badge.innerText = "OK";
            badge.classList.remove("badge-warning");
            badge.classList.add("badge-success");

            bipcaplen++;
            $("#lkcaplen").text(bipcaplen + "/" + sl_caplen);
            titleElement.innerHTML =
                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ THU VỀ";
            step_doitt = 6;
          
            $("#input").val("");
            $("#input").focus();
            LUU_LOG($("#txtNguoithuchien").text(), "OK", "Đổi thị trường " + $("#txttutt").text() + "sang thị trường " + $("#txtsangtt").text() + maNhap + "");

        } else {

            Swal.fire("Mã không nằm trong danh sách cấp lên", "", "error");
            $("#input").val("");
            $("#input").focus();
            step_doitt = 7;
            LUU_LOG($("#txtNguoithuchien").text(), "NG", "Đổi thị trường " + $("#txttutt").text() + "sang thị trường " + $("#txtsangtt").text()+" Mã không nằm trong danh sách cấp lên "+ maNhap + "");

        }
    }




    $("#input").keydown(function (e) {
        if (e.keyCode === 13) {
            var inputValue = $(this).val();

            switch (step_doitt) {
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
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MODEL ";
                                    $("#txtNguoithuchien").text(result.data.toUpperCase());
                                    localStorage.setItem("NguoiThucHien", result.data.toUpperCase());

                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 2;
                                } else {
                                    var smnv = new Audio("/audio/saimanv.wav");
                                    smnv.play();
                                    Swal.fire("Sai mã nhân viên!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 1;
                                }
                            },
                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step_doitt = 1;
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
                                        "/audio/QUETTTCU.wav"
                                    );
                                    qmvttv.play();

                                    $("#txtmodel").text(result.data);
                                    localStorage.setItem("Model", result.data);
                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT THỊ TRƯỜNG CŨ ";
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 3;
                                } else {
                                    var smvt = new Audio("/audio/saimodel.wav");
                                    smvt.play();
                                    Swal.fire("Model không tồn tại!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 2;
                                }
                            },
                            error: function () {
                                Swal.fire(
                                    "thi truong khong ton tai",
                                    inputValue,
                                    "error"
                                );
                                $("#input").val("");
                                $("#input").focus();
                                step_doitt = 2;
                            },
                        });
                        break;
                    }
                case 3:
                    {
                        $.ajax({
                            url: "/home/Checkthitruong",
                            type: "Get",
                            data: { thitruong: inputValue },
                            success: function (result) {
                                if (result.success) {
                                    var data = result.data;
                                    console.log("Thi truong cũ: ", data);

                                    var qmlk = new Audio(
                                        "/audio/QUETTTMOI.wav"
                                    );
                                    qmlk.play();
                                    $("#txttutt").text(inputValue);
                                    localStorage.setItem("TuThiTruong", result.data);

                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT THỊ TRƯỜNG MỚI ";
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 4;
                                }
                                else {
                                    var smvt = new Audio("/audio/saimathitruong.wav");
                                    smvt.play();
                                    Swal.fire("Thị trường không tồn tại!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 3;

                                }
                            },
                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step_doitt = 3;
                            },
                        });
                        break;
                    }


                case 4:
                    {
                        $.ajax({
                            url: "/home/Checkthitruong",
                            type: "Get",
                            data: { thitruong: inputValue },
                            success: function (result) {
                                if (result.success) {
                                    var data = result.data;
                                    console.log("Thi truong moi : ", data);

                                    var qmlk = new Audio(
                                        "/audio/QUETCONGDOAN.wav"
                                    );
                                    qmlk.play();
                                    $("#txtsangtt").text(inputValue);
                                    localStorage.setItem("SangThiTruong", result.data);


                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT CÔNG ĐOẠN";
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 5;
                                    localStorage.setItem("step_doitt", step_doitt);
                                }
                                else {
                                    var smvt = new Audio("/audio/saimathitruong.wav");
                                    smvt.play();
                                    Swal.fire("thị trường không tồn tại!", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 4;

                                }
                            },
                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step_doitt = 4;
                            },
                        });
                        break;
                    }
                case 5:
                    {

                        $.ajax({
                            url: "/home/laylktt",
                            type: "Get",
                            data: { thitruongcu: $("#txttutt").text(), thitruongmoi: $("#txtsangtt").text(), model: $("#txtmodel").text(), congdoan: inputValue },
                            success: function (result) {
                                if (result.success) {
                                    var data = result.data;

                                    $("#txtcongdoan").val(inputValue);
                                    $("#lkthuve").text("0" + "/" + result.data.sllkcu);
                                    $("#lkcaplen").text("0" + "/" + result.data.sllkmoi);

                                    sl_thuve = result.data.sllkcu;
                                    sl_caplen = result.data.sllkmoi;
                                    bipcaplen = bipthuve = 0;

                                    slmax = result.data.sllkcu;
                                    if (slmax > result.data.sllkmoi) {
                                        slmax = slmax;
                                    }
                                    else {
                                        slmax = result.data.sllkmoi;
                                    }

                                    $.ajax({
                                        url: "/home/GetCardPartial",
                                        type: "GET",
                                        data: {
                                            thitruongcu: $("#txttutt").text(), thitruongmoi: $("#txtsangtt").text(), model: $("#txtmodel").text(), congdoan: inputValue
                                        },
                                        success: function (html) {
                                            $("#cardContainer").html(html);
                                        }
                                    });

                                    titleElement.innerHTML =
                                        "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ THU VỀ";
                                    $("#input").val("");
                                    $("#input").focus();

                                   

                                    if (sl_thuve == 0) {
                                        step_doitt = 7;
                                        titleElement.innerHTML =
                                            "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ CẤP LÊN";
                                        var QMCL = new Audio("/audio/QUETMACAPLEN.wav");
                                        QMCL.play();
                                    }
                                    else {
                                        step_doitt = 6;
                                        var QMTT = new Audio("/audio/QUETMATHUVE.wav");
                                        QMTT.play();
                                    }
                                    LUU_LOG($("#txtNguoithuchien").text(), "OK", "Đổi thị trường " + $("#txttutt").text() + "sang thị trường " + $("#txtsangtt").text() + inputValue + "");

                                }
                                else {
                                    var smvt = new Audio("/audio/saimathitruong.wav");
                                    smvt.play();
                                    Swal.fire("CÔNG ĐOẠN KHÔNG CẦN ĐỔI LINH KIỆN", inputValue, "error");
                                    $("#input").val("");
                                    $("#input").focus();
                                    step_doitt = 5;
                                    LUU_LOG($("#txtNguoithuchien").text(), "NG", "Đổi thị trường " + $("#txttutt").text() + "sang thị trường " + $("#txtsangtt").text() + "CÔNG ĐOẠN KHÔNG CẦN ĐỔI LINH KIỆN" + inputValue+ "");

                                }
                            },
                            error: function () {
                                loiketnoi.play();
                                Swal.fire("Lỗi kêt nối máy chủ!", "", "error");
                                $("#input").val("");
                                $("#input").focus();
                                step_doitt = 5;
                            },
                        });
                        break;
                    }

                case 6:  // THU VỀ
                    {
                        let ma = inputValue;
                        checkLinhKienThuVe(ma);
                        if (bipthuve == sl_thuve && sl_caplen == bipcaplen) {
                            step_doitt = 5;
                            titleElement.innerHTML =
                                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT CÔNG ĐOẠN";
                            var qmlk = new Audio(
                                "/audio/QUETCONGDOAN.wav"
                            );
                            qmlk.play()
                            break;
                        }
                     
                        if (sl_thuve == bipthuve || sl_thuve == 0) {
                            step_doitt = 7;
                            titleElement.innerHTML =
                                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ CẤP LÊN";

                            var QMCL = new Audio("/audio/QUETMACAPLEN.wav");
                            QMCL.play();

                        }
                        
                        if (sl_caplen==0) {
                            step_doitt = 6;
                            titleElement.innerHTML =
                                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ THU VỀ";
                            var QMTV = new Audio("/audio/QUETMATHUVE.wav");
                            QMTV.play();
                        }

                       

                        break;
                    }
                case 7: // CÁP LÊN
                    {
                        let ma = inputValue;
                        checkLinhKiencaplen(ma);
                        if (bipthuve == sl_thuve && sl_caplen == bipcaplen) {
                            step_doitt = 5;
                            titleElement.innerHTML =
                                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT CÔNG ĐOẠN";
                            var qmlk = new Audio(
                                "/audio/QUETCONGDOAN.wav"
                            );
                            qmlk.play()
                            break;
                        }
                     
                        if (sl_caplen == bipcaplen || sl_caplen == 0) {
                            step_doitt = 6;
                            titleElement.innerHTML =
                                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ THU VỀ";
                            var QMTV = new Audio("/audio/QUETMATHUVE.wav");
                            QMTV.play();
                        }
                     
                        if (sl_thuve==0) {
                            step_doitt = 7;
                            titleElement.innerHTML =
                                "<i class='fa fa-wifi fa-fw' aria-hidden='true'></i> QUÉT MÃ CẤP LÊN";
                            var QMCL = new Audio("/audio/QUETMACAPLEN.wav");
                            QMCL.play();
                        
                        }
                       
                        break;
                    }
            }
        }
    });
});



