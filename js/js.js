$(function(){
    console.log("heyy yaallll")
    var $para = $('#parra')
    var $button1 = $('.btn1')
    var $button2 = $('.btn2')
    
    $button1.on('click',function(){
        $para.hide()
    })
    $button2.on('click',function(){
        $para.show()
    })
});