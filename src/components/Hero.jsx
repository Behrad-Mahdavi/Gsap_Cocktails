import React from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
// ✅ تغییر در Import: برای پروژه‌های ماژولار، بهتر است پلاگین‌ها را جداگانه وارد کنید.
import { SplitText } from 'gsap/SplitText'; 
import { ScrollTrigger } from 'gsap/ScrollTrigger'; 


// ✅ مرحله مهم: ثبت پلاگین‌ها در ابتدای فایل، قبل از استفاده.
gsap.registerPlugin(SplitText, ScrollTrigger);


function Hero() {
    // از آنجایی که انیمیشن‌ها باید فقط یک بار اجرا شوند و به DOM وابسته هستند،
    // از useGSAP با Dependency Array خالی استفاده می‌کنیم.
    useGSAP(() => {
        // ۱. تقسیم‌بندی متن برای عنوان و زیرعنوان
        const hersoSplit = new SplitText('.title', { type: 'chars, words, lines' });
        const paragraphSpilit = new SplitText('.subtitle', { type: 'lines' }); 
        
        // ۲. اعمال کلاس گرادیان به تک تک حروف عنوان
        hersoSplit.chars.forEach((char) => { 
            char.classList.add('text-gradient');
        });

        // ۳. انیمیشن ورود (Intro Animation) عنوان (حروف)
        gsap.from(hersoSplit.chars, {
            y: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
        });

        // ۴. انیمیشن ورود (Intro Animation) زیرعنوان (خطوط)
        gsap.from(paragraphSpilit.lines, {
            opacity: 0, // ✅ برای انیمیشن ورود، باید opacity را از 0 شروع کنید.
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 1, // تأخیر برای اجرای بعد از عنوان
        });

        // ۵. اصلاح خطای نحوی ScrollTrigger
        // تعریف تایم‌لاین و اختصاص آن به یک متغیر
        const scrollTimeline = gsap.timeline ({
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
                // markers: true,
             }
        }); // ⬅️ پرانتز تایم‌لاین اینجا بسته شد
        
        // سپس متدهای انیمیشن را به متغیر تایم‌لاین زنجیره می‌کنیم
        scrollTimeline
             .to('.right-leaf', { y: 200 }, 0)
             .to('.left-leaf', { y: -200 }, 0);
        
    }, []);

  return (
    <>
    <section id='hero' className='noisy'>
            <h1 className='title' id='behrad'>MOJITO</h1>
            <img src="/images/hero-left-leaf.png" alt="left-leaf" className='left-leaf' />
            <img src="/images/hero-right-leaf.png" alt="right-leaf" className='right-leaf' />
            <div className='body'>
                <div className='content'>
                    {/* توجه: کلاس 'sapce-y-5 hideen' باید 'space-y-5 hidden' باشد */}
                    <div className='space-y-5 hidden md:block'>
                        <p>Cool. Crisp. Classic.</p>
                        <p className='subtitle'>Sip the Spirit <br /> of summer </p>
                    </div>
                    <div className='view-cocktails'>
                        <p className='subtitle'>Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
                <a href="#cocktails">View Cocktails</a>
                </p>
                    </div>
                </div>
            </div>

    </section>

    </>
  )
}

export default Hero