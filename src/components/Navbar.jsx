import React from 'react'
import { navLinks } from '../../constans'; // یا '../constans' بر اساس مسیر درست شما
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';




function Navbar() {
    useGSAP(() => {
        // ۱. تعریف navTween
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: "nav",
                start: "top top", // 💡 بهتر است start را "top top" تنظیم کنید
                end: "bottom top", // یک end مناسب برای فعال شدن
                // scrub: true, // اگر می‌خواهید انیمیشن با اسکرول همگام باشد
            } // ✅ کروشه آبجکت scrollTrigger اینجا بسته شد
        }); // ✅ پرانتز و کروشه آبجکت timeline اینجا بسته شد

        // ۲. اضافه کردن انیمیشن به تایم‌لاین (باید داخل useGSAP باشد)
        navTween.fromTo("nav", {
            backgroundColor: "transparent",
        }, { // 💡 از fromTo استفاده شده، بنابراین نیاز به دو آبجکت تنظیمات است
        backgroundColor: '#00000050',
        backgroundFilter: 'blur(10px)',
        duration: 1,
        ease: "power1.inout",
        });

    }, []); // Dependency array خالی

  return (
    <nav>

<div>

<a href="#home" className='flex items-center gap-2 '><p>Velver Pour</p>
<img src="/images/logo.png" alt="" />
    </a>
    <ul>

        {navLinks.map((link)=>(
            <li key={link.id}>
                <a href={`#${link.id}`}>{link.title}</a>
            </li>
        ))}


    </ul>

</div>

    </nav>
  )
}

export default Navbar