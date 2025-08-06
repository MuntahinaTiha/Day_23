let imageWrapper = Array.from(document.querySelectorAll('.image_wrapper img'));
let previewBody = document.querySelector('.preview_body');
let close = document.querySelector('.close');
let previewImage = document.querySelector('.preview_image img');
let rightArrow = document.querySelector('.right_arrow');
let leftArrow = document.querySelector('.left_arrow');

imageWrapper.map((item,index)=>{
    item.addEventListener('click', function(){
        previewBody.classList.add('preview_active')
        previewImage.src = imageWrapper[index].src;
        // console.log(imageWrapper[index].src, previewImage.src);
        rightArrow.addEventListener('click', function(){
            index++;
            if(imageWrapper.length == index){
                index = 0;
            }
           previewImage.src = imageWrapper[index].src;
        });

        leftArrow.addEventListener('click', function(){
            index--;
            if(index < 0){
                index =  imageWrapper.length -1;
            }
           previewImage.src = imageWrapper[index].src;
        });
    })
})

close.addEventListener('click', function(){
    previewBody.classList.remove('preview_active');
});
