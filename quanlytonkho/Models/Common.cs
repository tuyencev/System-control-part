using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace quanlytonkho.Models
{
    
    public class Common
    {
        private readonly ChongNhamLinhKienEntities _context;
        public Common()
        {
            _context = new ChongNhamLinhKienEntities();
        }

        public static int tong_soluong_nhap()
        {
            try
            {

                using (var context = new ChongNhamLinhKienEntities())
                {
                    var today = DateTime.Now.Date;
                    var result = context.LICH_SU_KHO
                      .Where(x => x.LOAI_CAP_NHAT == "I" && x.NGAY == today)
                      .GroupBy(x => x.LOAI_CAP_NHAT)
                      .Select(g => new
                      {
                          soluong = g.Sum(x => x.SO_LUONG)
                      })

                     .FirstOrDefault();

                    return result?.soluong ?? 0;

                }
            }
            catch (SqlException ex)
            {
                // Log ra thông tin chi tiết của lỗi để hiểu rõ hơn
                Console.WriteLine(ex.Message);
                throw;
            }
        }
        public static int tong_soluong_xuat()
        {
            try
            {

                using (var context = new ChongNhamLinhKienEntities())
                {
                    var today = DateTime.Now.Date;
                    var result = context.LICH_SU_KHO
                      .Where(x => x.LOAI_CAP_NHAT == "E" && x.NGAY == today)
                      .GroupBy(x => x.LOAI_CAP_NHAT)
                      .Select(g => new
                      {
                          soluong = g.Sum(x => x.SO_LUONG)
                      })

                   .FirstOrDefault();

                    return result?.soluong ?? 0;

                }
            }
            catch (SqlException ex)
            {
                // Log ra thông tin chi tiết của lỗi để hiểu rõ hơn
                Console.WriteLine(ex.Message);
                throw;
            }
        }
        public static int tong_so_lk_tonthap()
        {
            try
            {

                using (var context = new ChongNhamLinhKienEntities())
                {

                    var data = (from p in context.PART_INFOMATION
                                join t in context.TON_KHO on p.PART_NO equals t.PART_NO
                                select new
                                {
                                    PartNo = p.PART_NO,
                                    TonKho = t.TON_KHO1,
                                    TonToiThieu = t.TON_TOI_THIEU
                                }).Where(x => x.TonKho < x.TonToiThieu)
                        .ToList();

                    return data.Count;

                }
            }
            catch (SqlException ex)
            {
                // Log ra thông tin chi tiết của lỗi để hiểu rõ hơn
                Console.WriteLine(ex.Message);
                throw;
            }
        }
    }
}