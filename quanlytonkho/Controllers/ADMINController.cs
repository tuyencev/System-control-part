using OfficeOpenXml;
using quanlytonkho.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.UI.WebControls;
using System.Web.UI.WebControls.WebParts;

namespace quanlytonkho.Controllers
{
    public class ADMINController : Controller
    {
        // GET: ADMIN
        private readonly ChongNhamLinhKienEntities _context; 
        public ADMINController()
        {
            _context = new ChongNhamLinhKienEntities();
        }
        public ActionResult Index()
        {var today=DateTime.Now.Date;
            var lichsukho=_context.LICH_SU_KHO.Where(x=>x.NGAY==today).Take(5).ToList();
            var lichsudoitt=_context.HISTORY_IN_OUT.Take(4).ToList();
            ViewBag.lichsudoitt=lichsudoitt;
            ViewBag.tenpage = "Dashboard";

            return View(lichsukho);
         
        }

        [HttpPost]
        public JsonResult GetTonKhoData(string model)
        {
            var data = (from p in _context.PART_INFOMATION.Where(x=>x.MODEL==model)
                        join t in _context.TON_KHO on p.PART_NO equals t.PART_NO
                       
                        select new
                        {
                         
                            PartNo = p.PART_NO,
                            TonKho = t.TON_KHO1,
                            TonToiThieu = t.TON_TOI_THIEU
                        })
                        .ToList();

            return Json(data, JsonRequestBehavior.AllowGet);
        }
        [HttpPost]
        public JsonResult GetTonKhothapData(string model)
        {
            var data = (from p in _context.PART_INFOMATION.Where (x=>x.MODEL==model)
                        join t in _context.TON_KHO on p.PART_NO equals t.PART_NO
                        select new
                        {
                            PartNo = p.PART_NO,
                            TonKho = t.TON_KHO1,
                            TonToiThieu = t.TON_TOI_THIEU
                        }).Where(x=>x.TonKho<x.TonToiThieu)
                        .ToList();

            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult Caidat()
        {

            var part = _context.PART_INFOMATION.ToList();
            var user = _context.USER_INFO.ToList();
          var lichsukho=_context.LICH_SU_KHO.Take(1000).OrderByDescending(x=>x.ID).ToList();


            var tonkho =_context.TON_KHO.ToList();
            ViewBag.tonkho=tonkho;

            ViewBag.nguoidung = user;
            ViewBag.lichsukho=lichsukho;

            ViewBag.tenpage = "Cài đặt";
            return View(part);

          
        }

        [HttpPost]
        public JsonResult Save_detail(Guid? id, string partno, string partname, int tondau, int tonmin, string model, string thitruong, string congdoan)
        {
            try
            {
                if (id.HasValue && id != null)
                {
                    // Update
                    var existing = _context.PART_INFOMATION.FirstOrDefault(x => x.ID == id);
                    if (existing != null)
                    {
                        existing.PART_NO = partno;
                        existing.PART_NAME = partname;
                     
                        existing.MODEL = model;
                        existing.MARKET = thitruong;
                       
                        existing.PROCESS = congdoan;
                        existing.UPD_TIME= DateTime.Now;

                       
                    }
                }
                else
                {
                    // Insert
                    var newData = new PART_INFOMATION
                    {
                        ID=Guid.NewGuid(),
                        PART_NO = partno,
                        PART_NAME = partname,
                    
                        MODEL = model,
                        MARKET = thitruong,
                        PROCESS = congdoan,
                      UPD_TIME= DateTime.Now
                    };
                    _context.PART_INFOMATION.Add(newData);
                }

                _context.SaveChanges();
                return Json(new { success = true }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }
        [HttpPost]
        public JsonResult Delete(Guid id)
        {
            try
            {
                var item = _context.PART_INFOMATION.FirstOrDefault(x => x.ID == id);
                if (item != null)
                {
                    _context.PART_INFOMATION.Remove(item);
                    _context.SaveChanges();
                    return Json(new { success = true });
                }
                return Json(new { success = false, message = "Không tìm thấy mục cần xóa." });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        [HttpPost]
        public JsonResult Delete_tonkho(string partno)
        {
            try
            {
                var item = _context.TON_KHO.FirstOrDefault(x => x.PART_NO == partno);
                if (item != null)
                {
                    _context.TON_KHO.Remove(item);
                    _context.SaveChanges();
                    return Json(new { success = true });
                }
                return Json(new { success = false, message = "Không tìm thấy mục cần xóa." });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        [HttpPost]
        public JsonResult Save_tonkho(string partno, int tonkho, int tontoithieu)
        {
            try
            {
                if (partno != "")
                {
                    // Update
                    var existing = _context.TON_KHO.FirstOrDefault(x => x.PART_NO == partno);
                    if (existing != null)
                    {
                      
                        existing.TON_KHO1 = tonkho;
                        existing.TON_TOI_THIEU = tontoithieu;

                    }
                    else
                    {
                        // Insert
                        var newData = new TON_KHO
                        {

                            PART_NO = partno,
                            TON_KHO1 = tonkho,
                            TON_TOI_THIEU = tontoithieu,
                        };
                        _context.TON_KHO.Add(newData);
                    }

                    _context.SaveChanges();
                    return Json(new { success = true }, JsonRequestBehavior.AllowGet);
                }
                else
                {
                    return Json(new { success = false });
                }

            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        [HttpPost]
        public JsonResult ImportExcel(HttpPostedFileBase excelFile)
        {
            if (excelFile != null && excelFile.ContentLength > 0)
            {
                // xoa tat ca cac du lieu cu

                using (var context=new ChongNhamLinhKienEntities())
                {
                    var list= context.PART_INFOMATION.ToList();
                    context.PART_INFOMATION.RemoveRange(list);
                    context.SaveChanges();
                }

                ExcelPackage.LicenseContext = LicenseContext.NonCommercial;
                using (var package = new ExcelPackage(excelFile.InputStream))
                {
                    ExcelWorksheet worksheet = package.Workbook.Worksheets[0]; // sheet đầu tiên
                    int rowCount = worksheet.Dimension.Rows;

                    for (int row = 2; row <= rowCount; row++) // Bỏ dòng tiêu đề (row 1)
                    {
                        var partno = worksheet.Cells[row, 1].Text; // cột A
                        var partname = worksheet.Cells[row, 2].Text; // cột B
                    
                        var model = worksheet.Cells[row, 3].Text;
                        var thitruong = worksheet.Cells[row, 4].Text;
                        var congdoan = worksheet.Cells[row, 5].Text;
                        // Tạo đối tượng & lưu DB
                        var sp = new PART_INFOMATION
                        {
                            ID = Guid.NewGuid(),
                            PART_NO = partno,
                            PART_NAME = partname,
                       
                            MODEL = model,
                            MARKET = thitruong,
                            PROCESS = congdoan
                        };

                        _context.PART_INFOMATION.Add(sp);
                    }
                    _context.SaveChanges();
                }
                return Json(new { success = true, message = "Nhập thành công" });
            }
            else
            {
                return Json(new { success = false, message = "Chưa chọn file." });
            }

           
        }

        [HttpPost]
        public JsonResult ImportExcel_tonkho(HttpPostedFileBase excelFile)
        {
            if (excelFile != null && excelFile.ContentLength > 0)
            {
                ExcelPackage.LicenseContext = LicenseContext.NonCommercial;
                using (var package = new ExcelPackage(excelFile.InputStream))
                {
                    ExcelWorksheet worksheet = package.Workbook.Worksheets[0]; // sheet đầu tiên
                    int rowCount = worksheet.Dimension.Rows;

                    for (int row = 2; row <= rowCount; row++) // Bỏ dòng tiêu đề (row 1)
                    {
                        var partno = worksheet.Cells[row, 1].Text; // cột A
                        var tonkho = worksheet.Cells[row, 2].Text; // cột B

                        var tontoithieu = worksheet.Cells[row, 3].Text;

                        if (tonkho == "")
                        {
                            tonkho = "0";
                        }
                        if (tontoithieu == "")
                        {
                            tontoithieu = "0";
                        }
                        var existing = _context.TON_KHO.FirstOrDefault(x => x.PART_NO == partno);

                        if (existing != null)
                        {
                          

                            existing.TON_KHO1 =Convert.ToInt32(tonkho);
                            existing.TON_TOI_THIEU =Convert.ToInt32( tontoithieu);

                        }
                        else
                        {
                            var newData = new TON_KHO
                            {

                                PART_NO = partno,
                                TON_KHO1 = Convert.ToInt32(tonkho),
                                TON_TOI_THIEU = Convert.ToInt32(tontoithieu),
                            };
                            _context.TON_KHO.Add(newData);
                        }
                    }
                    _context.SaveChanges();
                }
                return Json(new { success = true, message = "Nhập thành công" });
            }
            else
            {
                return Json(new { success = false, message = "Chưa chọn file." });
            }


        }



        [HttpPost]
        public JsonResult Save_user( string username, string password, int usertype,  string ghichu)
        {
            try
            {
                if ( username != null)
                {
                    // Update
                    var existing = _context.USER_INFO.FirstOrDefault(x => x.USERNAME == username);
                    if (existing != null)
                    {
                        existing.PARTWORD = password;
                        existing.USER_TYPE = usertype;
                        existing.DESCRIBE = ghichu;
                      
                    }
                    else
                    {
                        // Insert
                        var newData = new USER_INFO
                        {

                            USERNAME = username,
                            PARTWORD = password,
                            USER_TYPE = usertype,
                            DESCRIBE = ghichu,

                        };
                        _context.USER_INFO.Add(newData);
                    }

                    _context.SaveChanges();
                    return Json(new { success = true }, JsonRequestBehavior.AllowGet);
                }
               else { return Json(new { success = false });
                }
               
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }


        [HttpPost]
        public JsonResult Delete_user(string username)
        {
            try
            {
                var item = _context.USER_INFO.FirstOrDefault(x => x.USERNAME == username);
                if (item != null)
                {
                    _context.USER_INFO.Remove(item);
                    _context.SaveChanges();
                    return Json(new { success = true });
                }
                return Json(new { success = false, message = "Không tìm thấy mục cần xóa." });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }


        public JsonResult laytonkho()
        {
            try
            {
                var tonkho=_context.TON_KHO.ToList  ();
                return Json(new { success = true, data = tonkho }, JsonRequestBehavior.AllowGet);
            }


            catch (Exception)
            {

                return Json(new { success = false });
            }
        
        }


    }
}