const tl = gsap.timeline();
tl.from('#linksMenu' , {
    y:-250,
    duration:1
})
tl.from('#logo' , {
    x:250,
    duration: 2
})
tl.from('#iconMenu' , {
    x:-250,
    duration: 2
}, '<')
tl.from('#search', {
    scale:1.5,
    opacity:0,
    duration:2
})
tl.fromTo('#filter', {
    opacity:0,
}, {
    opacity:1
}
)
tl.from('.shop-section', {
    y:400,
    duration:3
})
tl.from('.crafts', {
    y:400,
    ease:"none",
    scrollTrigger: {
        trigger:"#craft",
        start:"top bottom",
        end:"+=500px",
        scrub:true,
    }
})
tl.from('.products', {
    y:500,
    ease:"none",
    scrollTrigger: {
        trigger:"#product",
        start:"top bottom",
        end:"+=500px",
        scrub:true,
    }
})
tl.from('.services', {
    y:500,
    ease:"none",
    scrollTrigger: {
        trigger:"#service",
        start:"top bottom",
        end:"+=500px",
        scrub:true,
    }
})
tl.from('.offers', {
    y:500,
    ease:"none",
    scrollTrigger: {
        trigger:"#offer",
        start:"top bottom",
        end:"+=500px",
        scrub:true,
    }
})

// Sections
const tlHeaderSection = gsap.timeline();
tlHeaderSection.from('.section h1' , {
    scale:1.5,
    duration:3,
    delay:3,
    opacity:0
})
tlHeaderSection.from('.section .circles' , {
    opacity:0,
    duration:3
}, '<')
tlHeaderSection.from('.section p', {
    opacity:0,
    y:10,
    duration:2
})
tlHeaderSection.from('.line', {
    y:100,
    duration:2,
    opacity:0
})
tlHeaderSection.from('.cards', {
    y:100,
    duration:2,
    opacity:0
})
tlHeaderSection.to('.circles span:nth-of-type(3)' , {
    y:8,
    duration:1,
    yoyo:true,
    repeat:-1,
    repeatDelay: 5,
    zIndex:20,
    delay:3
})
tlHeaderSection.to('.circles span:nth-of-type(1)' , {
    x:-10,
    duration:1,
    yoyo:true,
    repeat:-1,
    repeatDelay: 5
},'<')
tlHeaderSection.to('.circles span:nth-of-type(2)' , {
    x:10,
    duration:1,
    yoyo:true,
    repeat:-1,
    repeatDelay: 5
},'<')

gsap.registerPlugin(ScrollTrigger);

const tlAboutus = gsap.timeline();
tlAboutus.from('.aboutus h1' , {
    scale:1.5,
    duration:3,
    delay:3,
    opacity:0
})
tlAboutus.from('.aboutus .circles' , {
    opacity:0,
    duration:3
}, '<')
tlAboutus.from('#logo-aboutus', {
    scale:1.5,
    duration:3,
    opacity:0
})
tlAboutus.from('#text-aboutus', {
    y:200,
    opacity:0,
    duration:2,
    ease: "elastic"
})
const tlProfile = gsap.timeline();
tlProfile.from('.profile', {
    scale:1.5,
    opacity:0,
    duration:2,
    delay:3
})
tlProfile.from('.pro-line', {
    y:100,
    duration:2,
    opacity:0
})
tlProfile.from('.subHeader', {
    y:200,
    duration:2,
    opacity:0,
})
tlProfile.from('.pro-cards', {
    y:100,
    duration:2,
    opacity:0
})

const tlManage = gsap.timeline();
tlManage.from('.subHeaderMan', {
    y:200,
    duration:2,
    opacity:0,  
    delay:3
})
tlManage.from('.cards-man', {
    y:100,
    duration:2,
    opacity:0
})
const tlSlider = gsap.timeline();
tlSlider.from('.slider', {
    y:100,
    opacity:0,
    delay:3,
    duration:2
})
tlSlider.from('.slider-dots', {
    y:200,
    opacity:0,
    duration:1
})
tlSlider.from('.slider-title', {
    y:300,
    opacity:0,
    duration:1
})
tlSlider.from('.slider-para', {
    y:400,
    opacity:0,
    duration:1
})
tlSlider.from('.slider-table', {
    y:500,
    opacity:0,
    duration:1
})
tlSlider.from('.slider-asses', {
    y:600,
    opacity:0,
    duration:1
})
tlSlider.from('.icons', {
    x:230,
    duration:2,
    opacity:0
})
const tlService = gsap.timeline();
tlService.from('.header-service', {
    y:100,
    opacity:0,
    delay:3,
    duration:2
})
tlService.from('.para-service', {
    y:200,
    opacity:0,
    duration:1
})
tlService.from('.status-service', {
    y:300,
    opacity:0,
    duration:1
})
tlService.from('.btn-service', {
    y:400,
    opacity:0,
    duration:1
})
tlService.from('.table-service', {
    y:500,
    opacity:0,
    duration:2
})
tlService.from('.subService', {
    y:700,
    opacity:0,
    duration:2
})
tlService.from('.service-cards', {
    y:900,
    opacity:0,
    duration:2
})
gsap.from('.login-form', {
    y:200,
    opacity:0,
    duration:3    
})
const tlIndex = gsap.timeline();
tlIndex.from('.image-logo', {
    y:100,
    opacity:0,
    delay:2,
    duration:4
})
tlIndex.from('.index-btn', {
    y:200,
    opacity:0,
    duration:3
})