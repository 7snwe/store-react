import React from 'react'
import { NavLink } from "react-router-dom";
function Hero() {
  return (
    /* القسم الرئيسي: يعطي هوامش سفلية، يمنع خروج المحتوى عن الحواف، ويحدد لون خلفية احتياطي */
    <section className="mb-12 overflow-hidden rounded-3xl bg-slate-900 dark:bg-slate-800">
      
      {/* حاوية المحتوى: تستخدم flex لتنسيق العناصر، وتحدد أقل ارتفاع بـ 500px لضمان ظهور الصورة */}
      <div className="relative flex flex-col items-center gap-8 md:flex-row min-h-[500px]">
        
        {/* طبقة الخلفية: inset-0 تجعلها تغطي كامل المساحة، و z-0 تضعها في الخلف */}
        <div className="absolute inset-0 z-0">
          
          {/* الصورة: لاحظ تم تغيير المسار ليعمل من مجلد public مباشرة */}
          {/* bg-cover تجعل الصورة تغطي المساحة، bg-center تضعها في المنتصف، opacity تتحكم في الشفافية */}
          <div 
            className="h-full w-full bg-cover bg-center opacity-60 bg-[url('/unnamed.png')]" 
          ></div>
          
          {/* التدرج اللوني (Overlay): يجعل الجهة اليسرى أغمق لتسهيل قراءة النص الأبيض فوق الصورة */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent"></div>
        </div>

        {/* محتوى النص: z-10 ليرتفع فوق طبقة الصورة، مع هوامش جانبية وعمودية */}
        <div className="relative z-10 flex flex-col items-start gap-6 px-10 py-16 md:w-3/5">
          
          {/* ملصق (Badge) صغير فوق العنوان الرئيسي */}
          <span className="rounded-full bg-blue-600/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-400">
            New Season Arrival
          </span>

          {/* العنوان الرئيسي: نص كبير وعريض (Extra Bold) مع تحكم في الحجم حسب الشاشة */}
          <h1 className="text-4xl font-black leading-tight text-white md:text-6xl tracking-tight">
            Upgrade Your <span className="text-blue-500">Lifestyle</span> Today
          </h1>

          {/* نص وصفي: يوضح تفاصيل العرض بلون رمادي فاتح ليكون مريحاً للعين */}
          <p className="max-w-md text-lg text-slate-300 leading-relaxed">
            Discover the best deals on premium electronics and fashion. Curated collections for the modern minimalist.
          </p>

          {/* حاوية الأزرار: تحتوي على زرين بتصميمات مختلفة (أساسي وثانوي) */}
          <div className="flex gap-4">
            {/* زر الشراء: مع تأثير الظل وتغيير اللون عند مرور الماوس (hover) */}
            <NavLink
              to="/products"
              className="flex items-center justify-center rounded-xl bg-blue-600 px-8 py-4 text-base font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25"
             >
              Shop Now
           </NavLink>

            
            {/* زر "اعرف المزيد": تصميم شفاف مع تأثير الزجاج (backdrop-blur) */}
            <button className="flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero