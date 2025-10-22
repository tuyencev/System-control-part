using quanlytonkho.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;

namespace quanlytonkho.Controllers
{
    public class HomeController : Controller
    {
        private readonly ChongNhamLinhKienEntities _context;
        
        public HomeController()
        {
            _context = new ChongNhamLinhKienEntities();
        }


        public static class MyStringStorage
        {
            public static string ten_lk { get; set; }
            public static string ma_lk { get; set; }
            public static string ten_model { get; set; }
            public static string ten_thitruong { get; set; }
            public static string ten_nguoidung { get; set; }
            public static string ma_nguoidung { get; set; }
            public static int? ton_kho { get; set; }
            public static int? so_luong_xuat { get; set; }
            public static string ghichu { get; set; }
            public static string qrcodebox {  get; set; }
         
        }
        public ActionResult index()
        {
            ViewBag.tenpage = "Lấy Linh Kiện";
            return View();
        }

        public ActionResult tralk()
        {
            ViewBag.tenpage = "Trả Linh Kiện";
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult doithitruong()
        {
            ViewBag.tenpage = "Đổi Thị Trường";
            ViewBag.Message = "Your contact page.";

            return View();
        }
        [HttpGet]
        public JsonResult CheckingOP(string id)
        {
           
            var nguoithaotac =  _context.USER_INFO.Where(x => x.PARTWORD == id).FirstOrDefault();
            if (nguoithaotac == null)
            {
                return Json(new { success = false });
            }
            string tenOP =nguoithaotac.USERNAME.ToString();
            MyStringStorage.ten_nguoidung= tenOP;


            return Json(new { success = true, data = tenOP }, JsonRequestBehavior.AllowGet);
        }
        public JsonResult Checkmodel(string model)
        {

            
            var tenmodel = _context.PART_INFOMATION.Where(x => x.MODEL == model).FirstOrDefault();
            if (tenmodel == null)
            {
                return Json(new { success = false });
            }
            string ten_model=tenmodel.MODEL.ToString();
            MyStringStorage.ten_model = tenmodel.MODEL;
           

            return Json(new { success = true, data = ten_model }, JsonRequestBehavior.AllowGet);
        }


        public JsonResult Checkthitruong(string thitruong)
        {
            try
            {
                var thi_truong = _context.PART_INFOMATION.Where(x => x.MODEL == MyStringStorage.ten_model && x.MARKET.Contains(thitruong)).FirstOrDefault();
                if (thi_truong == null)
                {
                    return Json(new { success = true, data="khongtontai" },JsonRequestBehavior.AllowGet);
                }
                else
                {
                    MyStringStorage.ten_thitruong = thitruong;


                    return Json(new { success = true, data = thitruong }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception)
            {

                return Json(new { success = false });
            }
          
        }
        public JsonResult Checkmalinhkien(string qrcode,string model,string thitruong)
        {
            // 'FE2-R341-000/11A/TABT/241001/15958/20/-/007-07/-


            // &/FE2-5871-000/fsdf/
            string[] ma = qrcode.Split('/');
            var malk = "";

            try
            {
                if (qrcode.StartsWith("&/"))
                {
                    malk = ma[1];
                }
                else
                {
                    malk = ma[0];
                }



                var part_no = _context.PART_INFOMATION.Where(x => x.MODEL == model && x.MARKET.Contains(thitruong) && x.PART_NO == malk).FirstOrDefault();
                if (part_no == null)
                {
                    return Json(new { success = true, data = "malk_khongdung" }, JsonRequestBehavior.AllowGet);
                }
                else
                {
                    var ton = _context.TON_KHO.Where(x => x.PART_NO == malk).FirstOrDefault();

                    if (ton == null)
                    {
                        return Json(new { success = true, data = "kho_none" }, JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        var tonkho = ton.TON_KHO1;
                        var part_name = part_no.PART_NAME;
                        MyStringStorage.ten_lk = part_name;
                        MyStringStorage.ma_lk = malk;
                        MyStringStorage.qrcodebox = qrcode;
                        MyStringStorage.ton_kho = tonkho;

                        var data_lk = new { lk = malk, ten = part_name, kho = tonkho };

                        return Json(new { success = true, data = data_lk }, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception)
            {

                return Json(new { success = false }, JsonRequestBehavior.AllowGet);
            }
           

        }

        public JsonResult Checkmalinhkientra(string qrcode)
        {
            // 'FE2-R341-000/11A/TABT/241001/15958/20/-/007-07/-
            string[] ma = qrcode.Split('/');
            var malk = "";
            if (qrcode.StartsWith("&/"))
            {
                malk = ma[1];
            }
            else
            {
                malk = ma[0];
            }


            var part_no = _context.PART_INFOMATION.Where(x =>  x.PART_NO == malk).FirstOrDefault();
            if (part_no == null)
            {
                return Json(new { success = false, data = "null" }, JsonRequestBehavior.AllowGet);
            }
            else
            {
                var ton = _context.TON_KHO.Where(x => x.PART_NO == malk).FirstOrDefault();

                if (ton == null)
                {
                    return Json(new { success = false, data = "kho_none" }, JsonRequestBehavior.AllowGet);
                }
                else
                {
                    var tonkho = ton.TON_KHO1;
                    var part_name = part_no.PART_NAME;
                    MyStringStorage.ten_lk = part_name;
                    MyStringStorage.ma_lk = malk;
                    MyStringStorage.qrcodebox = qrcode;
                    MyStringStorage.ton_kho = tonkho;

                    var data_lk = new { lk = malk, ten = part_name, kho = tonkho };

                    return Json(new { success = true, data = data_lk }, JsonRequestBehavior.AllowGet);
                }
            }

        }



        [HttpPost]
        public JsonResult Finaltralinhkien(string partno, string so_luong, string nguoidung)
        {
            DateTime now = DateTime.Now;
            TimeSpan timeSpan = DateTime.Now.TimeOfDay;
            try
            {
                if (ModelState.IsValid)
                {
                    var vande = new LICH_SU_KHO
                    {
                        LOAI_CAP_NHAT = "I",

                        PART_NO = partno,
                        SO_LUONG = Convert.ToInt32(so_luong),
                        NGAY = now,
                        GIO= timeSpan,
                        NGUOI_DUNG = nguoidung,
                        GHI_CHU = "Trả linh kiện model " +MyStringStorage.ten_model +" - Thị trường " +MyStringStorage.ten_thitruong+ " - " +MyStringStorage.qrcodebox

                    };

                    // Thêm người dùng vào cơ sở dữ liệu
                    _context.LICH_SU_KHO.Add(vande);
                    _context.SaveChanges();
                    return Json(new { success = true, });
                }
            }
            catch (Exception)
            {

                return Json(new { success = false, });
            }
            
           return Json(new { success = false, });
        }

        [HttpPost]
        public JsonResult Final(string partno, string so_luong, string nguoidung,string model,string thitruong)
        {
            DateTime now = DateTime.Now;
            TimeSpan timeSpan = DateTime.Now.TimeOfDay;
            try
            {
                if (ModelState.IsValid)
                {
                    var vande = new LICH_SU_KHO
                    {
                        LOAI_CAP_NHAT = "E",

                        PART_NO = partno,
                        SO_LUONG = Convert.ToInt32(so_luong),
                        NGAY = now,
                        GIO = timeSpan,
                        NGUOI_DUNG = nguoidung,
                        GHI_CHU = "Lấy linh kiện model " +model + " - Thị trường " + thitruong +" - "+MyStringStorage.qrcodebox

                    };

                    // Thêm người dùng vào cơ sở dữ liệu
                    _context.LICH_SU_KHO.Add(vande);
                    _context.SaveChanges();
                    return Json(new { success = true, });
                }
            }
            catch (Exception)
            {

                return Json(new { success = false, });
            }

            return Json(new { success = false, });
        }

        [HttpPost]
        public JsonResult SAVE_LOG(string USER, string RESULT,  string NOIDUNG)
        {
            DateTime now = DateTime.Now;
           
            try
            {
                if (ModelState.IsValid)
                {
                    var vande = new HISTORY_IN_OUT
                    {
                        ID= Guid.NewGuid(),

                        USER_ACTION = USER,
                        CHECK_RESULT =RESULT,
                        UPD_TIME = now,
                        DESCRIBE = NOIDUNG,
                                          };

                    // Thêm người dùng vào cơ sở dữ liệu
                    _context.HISTORY_IN_OUT.Add(vande);
                    _context.SaveChanges();
                    return Json(new { success = true, });
                }
            }
            catch (Exception)
            {

                return Json(new { success = false, });
            }

            return Json(new { success = false, });
        }


        // doi thi truong
        public JsonResult laylktt ( string thitruongcu,string thitruongmoi, string model, string congdoan)
        {

            // Lấy danh sách PART_NO của list mới
           



            var Listlkcu = _context.PART_INFOMATION.Where(x => x.MODEL == model && x.PROCESS == congdoan && x.MARKET.Contains(thitruongcu)).ToList();
           

            var Listlkmoi = _context.PART_INFOMATION.Where(x => x.MODEL == model && x.PROCESS == congdoan && x.MARKET.Contains(thitruongmoi)).ToList();


            var partNoMoi = new HashSet<string>(Listlkmoi.Select(x => x.PART_NO));

          
         var   Listlkcu_loc = Listlkcu.Where(x => !partNoMoi.Contains(x.PART_NO)).ToList();

            var partNoCu = new HashSet<string>(Listlkcu.Select(x => x.PART_NO));
          var  Listlkmoi_loc = Listlkmoi.Where(x => !partNoCu.Contains(x.PART_NO)).ToList();


            var sllk = new { sllkmoi = Listlkmoi_loc.Count, sllkcu=Listlkcu_loc.Count};

            if (Listlkmoi.Count > 0|| Listlkcu.Count>0)
            {
                return Json(new { success = true, data =sllk }, JsonRequestBehavior.AllowGet);
            }
            else { 
                
                return Json(new { success = false, }, JsonRequestBehavior.AllowGet); 
            }

        

        }

        public ActionResult GetCardPartial(string thitruongcu, string thitruongmoi, string model, string congdoan)
        {
            var Listlkcu = _context.PART_INFOMATION
                .Where(x => x.MODEL == model && x.PROCESS == congdoan && x.MARKET.Contains(thitruongcu)).ToList();

            var Listlkmoi = _context.PART_INFOMATION
                .Where(x => x.MODEL == model && x.PROCESS == congdoan && x.MARKET.Contains(thitruongmoi)).ToList();

            var partNoMoi = new HashSet<string>(Listlkmoi.Select(x => x.PART_NO));

            // Loại bỏ các PART_NO trùng trong list cũ
          var  Listlkcu_loc = Listlkcu.Where(x => !partNoMoi.Contains(x.PART_NO)).ToList();

            // Ngược lại, nếu cũng muốn lọc Listlkmoi để loại trừ những cái đã có ở Listlkcu ban đầu
            var partNoCu = new HashSet<string>(Listlkcu.Select(x => x.PART_NO));
          var  Listlkmoi_loc = Listlkmoi.Where(x => !partNoCu.Contains(x.PART_NO)).ToList();


            ViewBag.listlkcu = Listlkcu_loc;
            ViewBag.listlkmoi = Listlkmoi_loc;

            return PartialView("_CardLKPartial");
        }

    }
}