function expand_nav(){
    let nav = $('nav');
    nav.toggleClass("nav-open")

}

let index = 0;

function next_image(){
    let current_slide = $(".active-slide");
    let next_slide;
    if(index < 4){
        next_slide = current_slide.next();
        index += 1;
    } else{
        next_slide = current_slide.siblings().eq(1);
        index = 0;
    }
    current_slide.toggleClass("active-slide");
    next_slide.toggleClass("active-slide");
}

function prev_image(){
    let current_slide = $(".active-slide");
    let prev_slide;
    if(index > 0){
        prev_slide = current_slide.prev();
        index -= 1;
    } else{
        prev_slide = current_slide.siblings().eq(4);
        index = 4;
    }
    current_slide.toggleClass("active-slide");
    prev_slide.toggleClass("active-slide");
}