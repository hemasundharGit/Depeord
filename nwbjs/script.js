// Website Setting Toggle

$(function () {
    $('.setting_box_button').on('click', function () {
        $(".setting_box").toggleClass('setting_box_show')
    });
});

// End Here

// Popup Show


function openTab(tabId,tabDivId,count){	
		var tabwidcount=count; 
	
	for(let i=1; i<=tabwidcount; i++){
		if(tabId==i){
			$("#widget_tab_div_"+tabDivId+" #tab_"+i).addClass("active");
			$("#widget_tab_div_"+tabDivId+" #tabdisplay_"+i).show();
		}else{
			$("#widget_tab_div_"+tabDivId+" #tab_"+i).removeClass("active");
			$("#widget_tab_div_"+tabDivId+" #tabdisplay_"+i).hide();
		}
	} 
}



$('.edit, .add_product').click(function () {
    $('body').css('overflow', 'hidden');
});
$("body").on("click", ".add_banner, .edit_banner", function () {
    $(".popup_banner").show();
});
$(".add_section").click(function () {
    $(".popup_section").show();
});

$(".hero_image .add_widget").click(function () {
    $(".hero_widgets").show();
    $(".add_widget_popup").hide();
});

$(".logo .edit").click(function () {
    $(".add_logo_popup").show();
});
$(".call_button .edit, .header_button_edit").click(function () {
    $(".header_call_button_popup").show();
});
$(".header_text_button_edit, .header_layout_1_button .edit").click(function () {
    $(".header_text_button_popup").show();
});
$(".header_layout_1_button .edit").click(function () {
    $(".header_layout_1_button_popup").show();
});
$(".menu_items_edit_button, .sidenav_button").click(function () {
    $(".menu_edits_popup").show();
});
$(".menu_edit_open").click(function () {
    $(".menu_edit_section").show();
});
$(".delete_icon ").click(function () {
    $(".delete_popup").show();
});
$(".box_style_1").click(function () {
    $(".box_style_1_setting").show();
});
$(".video_widget_settings, .video_widget .edit").click(function () {
    $(".video_widget_popup").show();
});
$(".color_settings").click(function () {
    $(".popup_color_settings").show();
});
$(".store_module_setting").click(function () {
    $(".store_module_setting_popup").show();
});
$(".edit_product").click(function () {
    $(".edit_product_popup").show();
});
$(".header_settings").click(function () {
    $(".header_settings_popup").show();
});
$(".header_layouts_buttons").click(function () {
    $(".header_layouts_popup").show();
});
$(".footer_layouts_buttons").click(function () {
    $(".footer_layouts_popup").show();
});
$("footer .add_widget").click(function () {
    $(".add_footer_widget_popup").show();
});
$(".footer_header_widget .edit").click(function () {
    $(".footer_heading_popup").show();
});
$(".footer_menu_widget .edit").click(function () {
    $(".footer_menu_link_popup").show();
});
$(".footer_gallery_widget .edit").click(function () {
    $(".footer_gallery_popup").show();
});
$(".footer_location_widget .edit, .location_section .edit").click(function () {
    $(".location_widget").show();
});
$(".footer_socialmedia_widget .edit").click(function () {
    $(".social_media_widget").show();
});
$(".footer_blog_widget .edit").click(function () {
    $(".footer_blog_article").show();
});
$(".editor_widget .edit").click(function () {
    $(".editor_widget_popup").show();
});
$(".site_content").on("click", ".hero_image .edit", function () {
    $(".popup_hero_img").show();
});
$(".site_content").on("click", ".hero_video .edit", function () {
    $(".popup_video_img").show();
});
$(".site_content").on("click", ".heading_widget .edit", function () {
    $(".popup_div").hide();
    $(".heading_widget").show();
});
$(".site_content").on("click", ".review .edit", function () {
    $(".popup_div").hide();
    $(".popup_review_slider").show();
});
$(".site_content").on("click", ".blog_article_slider .edit", function () {
    $(".popup_blog_slider").show();
});
$(".site_content").on("click", ".image_scroller .edit", function () {
    $(".image_scroller_popup").show();
});
$(".site_content").on("click", ".row_settings .edit", function () {
    $(".popup_section").show();
});
$(".site_content").on("click", ".buttons .edit", function () {
    $(".button_popup").show();
});
$(".site_content").on("click", ".g_slider .edit", function () {
    $(".gallery_slider_popup").show();
});
$(".site_content").on("click", ".s_gallery .edit", function () {
    $(".gallery_popup").show();
});
$('.footer_div, .site_content').on("click", ".image_widget .edit", function () {
    $(".image_widget_popup").show();
});

$('.product_thumnail_img .edit').click(function (event) {
    event.preventDefault();
    window.open('./edit_product.php', "edit_product", "width=1000,height=600,scrollbars=yes");
});

$('.add_product').click(function (event) {
    event.preventDefault();
    window.open('./add_product.php', "add_product", "width=1000,height=600,scrollbars=yes");
});


$("input:radio[name=insert_row]").click(function () {
    var insertrow = $(this).val();
    if (insertrow == 'one') {
        $(".for_single_column").show();
    } else {
        $(".popup_section").show();
        $(".popup_add_section").hide();
    }
});


// End Here

$('#row_coloum').change(function () {
    if ($('#row_coloum option:selected').val() == '2') {
        $('.coloum_one, .coloum_two').show();
        $('.coloum_three, .coloum_four, .coloum_five, .coloum_six').hide();
        $('#1_Coloum, #2_Coloum, #coloum_width_1').show();
        $('#3_Coloum, #4_Coloum, #5_Coloum, #6_Coloum').hide();
    } else if ($('#row_coloum option:selected').val() == '3') {
        $('.coloum_one, .coloum_two, .coloum_three').show();
        $('.coloum_four, .coloum_five, .coloum_six').hide();
        $('#1_Coloum, #2_Coloum, #3_Coloum, #coloum_width_1').show();
        $('#4_Coloum, #5_Coloum, #6_Coloum').hide();
    } else if ($('#row_coloum option:selected').val() == '4') {
        $('.coloum_one, .coloum_two, .coloum_three, .coloum_four').show();
        $('.coloum_five, .coloum_six').hide();
        $('#1_Coloum, #2_Coloum, #3_Coloum, #4_Coloum, #coloum_width_1').show();
        $('#5_Coloum, #6_Coloum').hide();
    } else if ($('#row_coloum option:selected').val() == '5') {
        $('.coloum_one, .coloum_two, .coloum_three, .coloum_four, .coloum_five').show();
        $('.coloum_six').hide();
        $('#1_Coloum, #2_Coloum, #3_Coloum, #4_Coloum, #5_Coloum, #coloum_width_1').show();
        $('#6_Coloum').hide();
    } else if ($('#row_coloum option:selected').val() == '6') {
        $('.coloum_one, .coloum_two, .coloum_three, .coloum_four, .coloum_five, .coloum_six, #coloum_width_1').show();
        $('#1_Coloum, #2_Coloum, #3_Coloum, #4_Coloum, #5_Coloum, #6_Coloum').show();
    } else {
        $('.coloum_six, .coloum_two, .coloum_three, .coloum_four, .coloum_five').hide();
        $('.coloum_one').show();
        $('#coloum_width_1').hide();
    }
});

// Popup Close

$(".popup_close, .customization_cancel_button").click(function () {
    $(".popup_div").hide();
    $('body').css('overflow', '');
});

// End Here


$('input:radio[name=custom_spacing_options]').click(function () {
    var custom_spacing_options = $(this).val();
    if (custom_spacing_options == 'yes') {
        $('.spacing_section').show();
    } else {
        $('.spacing_section').hide();
    }
});


// Sticky

$(document).ready(function () {
    $(window).scroll(function () {
        $('.sticky').toggleClass("sticky_header", ($(window).scrollTop() > 0));
        $('.sticky_2').toggleClass("sticky_header", ($(window).scrollTop() > 0));
        $('.sticky_layout_4 .header_layout_4, .sticky_layout_4 .header_layout_4_transparent, .sticky_layout_4_2 .header_layout_4, .sticky_layout_4_2 .header_layout_4_transparent').toggleClass("sticky_header", ($(window).scrollTop() > 150));
    });
});


// End Here

// Search

$(".header_layout_1_search_button > a, .header_search_button > a").click(function () {
    $(".search_div").fadeToggle("slow");
});

// Header

// Side Menu 

$('.open_sidemenu').click(function () {
    $('.sidenav').css('right', '0%');
});
$('.close_sidemenu').click(function () {
    $('.sidenav').css('right', '-100%');
});


$('.header_layout_1 .menu_dropdown > i, .header_layout_1_transparent .menu_dropdown > i').on("click", function () {
    $(this).parent().siblings().find("ul").hide()
    $(this).next('ul').stop(true, false, true).toggle();
    return false
});
$('.header_layout_1 .sub_menu_dropdown > i, .header_layout_1_transparent .sub_menu_dropdown > i').on("click", function () {
    $(this).parent().siblings().find("ul").hide()
    $(this).next('ul').stop(true, false, true).toggle();
    return false
});


var ww = $(window).width();
if (ww < 800) {

	$('.header_layout_2 .menu_dropdown > i,.header_layout_2_transparent .menu_dropdown > i, .header_layout_3 .menu_dropdown > i, .header_layout_3_transparent .menu_dropdown > i, .header_layout_4 .menu_dropdown > i, .header_layout_4_transparent .menu_dropdown > i').on("click", function () {
        $(this).parent().siblings().find("ul").hide()
        $(this).next('ul').stop(true, false, true).toggle();
        return false
    });
    $('.header_layout_2 .sub_menu_dropdown > i, .header_layout_3 .sub_menu_dropdown > i, .header_layout_3_transparent .sub_menu_dropdown > i, .header_layout_4 .sub_menu_dropdown > i, .header_layout_4_transparent .sub_menu_dropdown > i').on("click", function () {
        $(this).parent().siblings().find("ul").hide()
        $(this).next('ul').stop(true, false, true).toggle();
        return false
    });
}

// End Here

// Footer

$('#footer_1_coloum').change(function () {
    if ($('#footer_1_coloum option:selected').val() == '2') {
        $('#1_Coloum_footer_1, #2_Coloum_footer_1, #coloum_width_footer_1').show();
        $('#3_Coloum_footer_1, #4_Coloum_footer_1').hide();
    } else if ($('#footer_1_coloum option:selected').val() == '3') {
        $('#1_Coloum_footer_1, #2_Coloum_footer_1, #3_Coloum_footer_1, #coloum_width_footer_1').show();
        $('#4_Coloum_footer_1').hide();
    } else if ($('#footer_1_coloum option:selected').val() == '4') {
        $('#1_Coloum_footer_1, #2_Coloum_footer_1, #3_Coloum_footer_1, #4_Coloum_footer_1, #coloum_width_footer_1').show();
    } else {
        $('#coloum_width_footer_1').hide();
    }
});

$('#footer_2_coloum').change(function () {
    if ($('#footer_2_coloum option:selected').val() == '2_Coloum_footer_2') {
        $('#1_Coloum_footer_2, #2_Coloum_footer_2, #coloum_width_footer_2').show();
        $('#3_Coloum_footer_2, #4_Coloum_footer_2').hide();
    } else if ($('#footer_2_coloum option:selected').val() == '3_Coloum_footer_2') {
        $('#1_Coloum_footer_2, #2_Coloum_footer_2, #3_Coloum_footer_2, #coloum_width_footer_2').show();
    } else {
        $('#coloum_width_footer_2').hide();
    }
});

$('#footer_menu_style').change(function () {
    if ($('#footer_menu_style option:selected').val() == 'footer_menu_style_none') {
        $('.footer_menu_widget').removeClass('arrow bullet_points');
    } else if ($('#footer_menu_style option:selected').val() == 'footer_menu_style_bullet') {
        $('.footer_menu_widget').removeClass('arrow').addClass('bullet_points');
    } else {
        $('.footer_menu_widget').removeClass('bullet_points').addClass('arrow');
    }
});

$('#footer_menu_alignment').change(function () {
    if ($('#footer_menu_alignment option:selected').val() == 'no') {
        $('.menu_center_align').show();
        $('.footer_menu_widget > ul').addClass('menu_widget_horizontal')
    } else {
        $('.menu_center_align').hide();
        $('.footer_menu_widget > ul').removeClass('menu_widget_horizontal')
    }
});

$('input:radio[name=menu_items_align]').click(function () {
    var menu_items_align = $(this).val();
    if (menu_items_align == 'left') {
        $('.footer_menu_widget > ul').addClass('text-left');
        $('.footer_menu_widget > ul').removeClass('text-center text-right');
    } else if (menu_items_align == 'center') {
        $('.footer_menu_widget > ul').addClass('text-center');
        $('.footer_menu_widget > ul').removeClass('text-left text-right');
    } else if (menu_items_align == 'right') {
        $('.footer_menu_widget > ul').addClass('text-right');
        $('.footer_menu_widget > ul').removeClass('text-left text-center');
    } else {
        $('.footer_menu_widget > ul').removeClass('text-left text-center text-right');
    }
});

$('input:radio[name=text-alignment]').click(function () {
    var text_alignment = $(this).val();
    if (text_alignment == 'left') {
        $('.footer_header_widget').addClass('text-left');
        $('.footer_header_widget').removeClass('text-center text-right');
    } else if (text_alignment == 'center') {
        $('.footer_header_widget').addClass('text-center');
        $('.footer_header_widget').removeClass('text-left text-right');
    } else if (text_alignment == 'right') {
        $('.footer_header_widget').addClass('text-right');
        $('.footer_header_widget').removeClass('text-left text-center');
    } else {
        $('.footer_header_widget').removeClass('text-left text-center text-right');
    }
});

$('#img_custom_width').change(function () {
    if ($('#img_custom_width option:selected').val() == 'custom') {
        $('.image_custom_width').show();
    } else {
        $('.image_custom_width').hide();
    }
});


$('input:radio[name=footer_1_disply]').click(function () {
    var footerdisplay = $(this).val();
    if (footerdisplay == 'footer1show') {
        $('.footer1settings').show();
        $('.footer_1').show();
    } else {
        $('.footer1settings').hide();
        $('.footer_1').hide();
    }
});


$('input:radio[name=add_link]').click(function () {
    var add_link = $(this).val();
    if (add_link == 'yes') {
        $('.footer_heading_url').show();
    } else {
        $('.footer_heading_url').hide();
    }
});


$('input:radio[name=footer_blog_img]').click(function () {
    var footerblogimg = $(this).val();
    if (footerblogimg == 'yes') {
        $('.footer_blog_article').addClass('no_blog_img');
    } else {
        $('.footer_blog_article').removeClass('no_blog_img');
    }
});

// End Here

// Widget Popup


$('.site_content').on("click", ".add_widget", function () {
    $(".add_widget_popup").show();
    $(".add_widget_popup .single_col_widget").hide();
});
$('.site_content').on("click", ".col-12 .add_widget", function () {
    alert('done')
    $(".add_widget_popup").show();
    $(".single_col_widget").show();
});

$("input:radio[name=addwidget]").click(function () {
    var addwidget = $(this).val();
    $(".add_widget_next").on('click', function () {
        if (addwidget == 'hero_image') {
            $(".add_widget_popup").hide();
            $(".popup_hero_img").show();
        } else if(addwidget == 'hero_video'){
            $(".add_widget_popup").hide();
            $(".popup_video_img").show();
        }else if(addwidget == 'banner_widget'){
            alert("Working");
        }else if(addwidget == 'text_block'){
            alert("Working");
        }else if(addwidget == 'location_map'){
            $(".add_widget_popup").hide();
            $(".location_widget").show();
        }else if(addwidget == 'location_map'){
            $(".add_widget_popup").hide();
            $(".location_widget").show();
        }else if(addwidget == 'review_widget'){
            $(".add_widget_popup").hide();
            $(".popup_review_slider").show();
        }else if(addwidget == 'review_widget'){
            $(".add_widget_popup").hide();
            $(".popup_review_slider").show();
        }else if(addwidget == 'store_module'){
            alert("Working");
        }else if(addwidget == 'blog_articles'){
            $(".add_widget_popup").hide();
            $(".popup_blog_slider").show();
        }
        else if(addwidget == 'gallery'){
            $(".add_widget_popup").hide();
            $(".gallery_slider_popup").show();
        }else if(addwidget == 'Image'){
            $(".add_widget_popup").hide();
            $(".image_widget_popup").show();
        }else if(addwidget == 'heading'){
            $(".add_widget_popup").hide();
            $(".heading_widget").show();
        }else if(addwidget == 'Button'){
            $(".add_widget_popup").hide();
            $(".button_popup").show();
        }else{
            alert("Working");
        }
    });
});

// Hero Image

$('.popup_hero_img #row-width').change(function () {
    if ($('#row-width option:selected').val() == 'container-width') {
        $('.hero_image .hero_slide_content .container').removeClass('row_full');
    } else {
        $('.hero_image .hero_slide_content .container').addClass('row_full');
    }
});

$('input:radio[name=hero_image_add_coloums]').click(function () {
    var herocoloums = $(this).val();
    if (herocoloums == 'yes') {
        $('#hero_image_coloum_settings').show()
        $('#hero_desktop').append(hero_column_1);
    } else {
        $('#hero_image_coloum_settings').hide()
    }
});


$('input:radio[name=herowidgets]').click(function () {
    var herowidgets = $(this).val();
    if (herowidgets == 'Image') {
        $('<div class="image_widget widget options_mode"> <div class="user_options"> <a href="#/"><img src="images/edit-icon.png" alt="edit_icon" class="edit"></a> <a href="#/"><img src="images/del-icon.png" alt="delete_icon" class="delete_icon"></a> </div><a href="#/"><img src="" alt="lOGO" id="image_widget_url"></a> </div>').insertBefore('.hero_slide_content .column-block .add_widget')
        $(".image_widget_popup").show();
        $(".hero_widgets").hide()
    } else if (herowidgets == 'Heading') {
        $('<div class="heading_widget widget options_mode"><div class="user_options"><a href="#/"><img src="images/edit-icon.png" alt="edit_icon" class="edit"></a><a href="#/"><img src="images/del-icon.png" alt="delete_icon" class="delete_icon"></a></div><h3 id="heading">Heading</h3></div>').insertBefore('.hero_slide_content .column-block .add_widget')
        $(".heading_widget").show();
        $(".hero_widgets").hide()
    } else {
        alert('Coming Soon')
    }
});


$(".site_content").on("click", '.hero_slide_content .add_widget', function () {
    $(".hero_widgets").show();
});

var hero_column_1 = '<div class="hero_slide_content"> <div class="container"> <div class="row"> <div class="col-12 column-block"> <div class="text-center"> <a href="#/" class="add_widget">+ Add Widget</a> </div></div></div></div></div>';

var hero_column_2 = '<div class="hero_slide_content"> <div class="container"> <div class="row"> <div class="col-6 column-block"> <div class="text-center"> <a href="#/" class="add_widget">+ Add Widget</a> </div></div><div class="col-6 column-block"> <div class="text-center"> <a href="#/" class="add_widget">+ Add Widget</a> </div></div></div></div></div>'

var hero_column_3 = '<div class="hero_slide_content"> <div class="container"> <div class="row"> <div class="col-4 column-block"> <div class="text-center"> <a href="#/" class="add_widget">+ Add Widget</a> </div></div><div class="col-4 column-block"> <div class="text-center"> <a href="#/" class="add_widget">+ Add Widget</a> </div></div><div class="col-4 column-block"> <div class="text-center"> <a href="#/" class="add_widget">+ Add Widget</a> </div></div></div></div></div>'

$('#hero_image_column').change(function () {
    if ($('#hero_image_column option:selected').val() == '2') {
        $('#hero_image_coloum_1, #hero_image_coloum_2').show();
        $('#hero_image_coloum_3').hide();
        $('#hero_image_coloum_width').show();
        $('.hero_slide_content').replaceWith(hero_column_2);
    } else if ($('#hero_image_column option:selected').val() == '3') {
        $('#hero_image_coloum_1, #hero_image_coloum_2, #hero_image_coloum_3').show();
        $('#hero_image_coloum_width').show();
        $('.hero_slide_content').replaceWith(hero_column_3);
    } else {
        $('#hero_image_coloum_width').hide();
        $('.hero_slide_content').replaceWith(hero_column_1);
    }
});

$(function () {
    $(".popup_hero_img").on('click', '.hero_img_desktop', function (e) {
        e.preventDefault();
        $(".hero_img_desktop_input:hidden").trigger('click');
    });
});

$('input:radio[name=different_mobile_image]').click(function () {
    var diffmblimg = $(this).val();
    if (diffmblimg == 'yes') {
        $(".hero_mbl_img").show();
    } else {
        $(".hero_mbl_img").hide()
    }
});

// End Here

// Hero Video

$('input:radio[name=hero_video_add_coloums]').click(function () {
    var herovideocoloums = $(this).val();
    if (herovideocoloums == 'yes') {
        $('#hero_video_coloum_settings').show()
        $('#hero_video_desktop').append(hero_column_1);
    } else {
        $('#hero_video_coloum_settings').hide()
    }
});


$('.popup_video_img #row-width').change(function () {
    if ($('#row-width option:selected').val() == 'container-width') {
        $('.hero_video .hero_slide_content .container').removeClass('row_full');
    } else {
        $('.hero_video .hero_slide_content .container').addClass('row_full');
    }
});


$(function () {
    $(".popup_hero_video").on('click', '.hero_video_desktop', function (e) {
        e.preventDefault();
        $(".hero_video_desktop_input:hidden").trigger('click');
    });
});

$('#hero_video_column').change(function () {
    if ($('#hero_video_column option:selected').val() == '2') {
        $('#hero_video_coloum_1, #hero_video_coloum_2').show();
        $('#hero_video_coloum_3').hide();
        $('#hero_video_coloum_width').show();
        $('.hero_slide_content').replaceWith(hero_column_2);
    } else if ($('#hero_video_column option:selected').val() == '3') {
        $('#hero_video_coloum_1, #hero_video_coloum_2, #hero_video_coloum_3').show();
        $('#hero_video_coloum_width').show();
        $('.hero_slide_content').replaceWith(hero_column_3);
    } else {
        $('#hero_video_coloum_width').hide();
        $('.hero_slide_content').replaceWith(hero_column_1);
    }
});

// End Here

// Accordion

$(document).ready(function () {
    $(".accordion-container").on("click", ".accordion_set > a", function () {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
            $(this)
                .siblings(".accordion_content")
                .slideUp(200);
            $(".accordion_set > a i")
                .removeClass("fa-minus")
                .addClass("fa-plus");
        } else {
            $(".accordion_set > a i")
                .removeClass("fa-minus")
                .addClass("fa-plus");
            $(this)
                .find("i")
                .removeClass("fa-plus")
                .addClass("fa-minus");
            $(".accordion_set > a").removeClass("active");
            $(this).addClass("active");
            $(".accordion_content").slideUp(200);
            $(this)
                .siblings(".accordion_content")
                .slideDown(200);
        }
    });
});


$(document).ready(function () {
    $(".accordion-style2").on("click", ".accordion_set > a", function () {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
            $(this)
                .siblings(".accordion_content")
                .slideUp(200);
            $(".accordion_set > a i")
                .removeClass("fa-chevron-up")
                .addClass("fa-chevron-down");
        } else {
            $(".accordion_set > a i")
                .removeClass("fa-chevron-up")
                .addClass("fa-chevron-down");
            $(this)
                .find("i")
                .removeClass("fa-chevron-down")
                .addClass("fa-chevron-up");
            $(".accordion_set > a").removeClass("active");
            $(this).addClass("active");
            $(".accordion_content").slideUp(200);
            $(this)
                .siblings(".accordion_content")
                .slideDown(200);
        }
    });
});

// End Here

// Image Widget

$(function () {
    $(".image_widget_popup").on('click', '.image_widget', function (e) {
        e.preventDefault();
        $(".image_widget_input:hidden").trigger('click');
    });
});

$('.image_widget_input').change(function (event) {
    var imagewidgeturl = URL.createObjectURL(event.target.files[0]);
    $("#image_widget_url").attr('src', URL.createObjectURL(event.target.files[0]));
});

$('#img_custom_width').change(function () {
    if ($('#img_custom_width option:selected').val() == 'auto') {
        $('#image_widget_url').css({
            "width": "auto"
        });
    } else if ($('#img_custom_width option:selected').val() == 'full') {
        $('#image_widget_url').css({
            "width": "100%"
        });
    } else {
        alert('Working on it')
    }
});

$('.image_widget_popup .customization_save_button').click(function () {
    var image_alignment = $('input[name="image-alignment"]:checked').val();
    if (image_alignment == 'center') {
        $('.image_widget').addClass('text-center').removeClass('text-left text-right');
    } else if (image_alignment == 'left') {
        $('.image_widget').addClass('text-left').removeClass('text-center text-right');
    } else {
        $('.image_widget').addClass('text-right').removeClass('text-center text-left');
    }
});


// End Here


// accordion widget start here

// $(document).on('click','#accrdetail', function(){
//     var id=$(this).attr('data');
//    var opened=$(this).attr('open');		
//    if(opened=='open'){			
//        var offColor=$('#accroffColor'+id).val();
//        $(this).children('summary').children().css('color', offColor);
//    }else{
//        var activeColor=$('#accractiveColor'+id).val();
//        $(this).children('summary').children().css('color', activeColor);
//    }
// });

$(document).on('click','#accrdetail', function(){
	var id=$(this).attr('data');
   var opened=$(this).attr('open');		
   if(opened=='open'){			
	   var offColor=$('#accroffColor'+id).val();
	   $(this).children('summary').children().css('color', offColor);			
   }else{
	   var activeColor=$('#accractiveColor'+id).val();
	   $(this).children('summary').children().css('color', activeColor);

	   $('#widget_accordion_'+id+' #accrdetail').each(function(){
		   $(this).removeAttr('open');
		   })
		   $(this).attr('open');

   }		
	   
});


// accordion widget ends here


// Heading Widget

$('.heading_widget .customization_save_button').click(function () {
    var heading_alignment = $('input[name="heading-alignment"]:checked').val();
    if (heading_alignment == 'center') {
        $('#heading').addClass('text-center').removeClass('text-left text-right');
    } else if (heading_alignment == 'left') {
        $('#heading').addClass('text-left').removeClass('text-center text-right');
    } else {
        $('#heading').addClass('text-right').removeClass('text-center text-left');
    }
});

// End Here

// Review Slider

$('.popup_review_slider .customization_save_button').click(function () {
    var review_bg_option = $('input[name="review_bg_option"]:checked').val();
    if (review_bg_option == 'yes') {
        $('.review_slider_style_1 .review_block, .review_slider_style_2 .review_block, .review_slider_style_3 .review_block, .review_slider_style_4 .review_section').css({
            "background": "#f4f4f4"
        });
    } else {
        $('.review_slider_style_1 .review_block, .review_slider_style_2 .review_block, .review_slider_style_3 .review_block, .review_slider_style_4 .review_section').css({
            "background": "none"
        });
    }
    var review_add_img_option = $('input[name="review_add_img_option"]:checked').val();
    if (review_add_img_option == 'yes') {
        $('.review_profile_img').show();
        $('.review_slider_style_2 .review_author').css({
            "padding": "0px",
            "width": "100%"
        })
    } else {
        $('.review_profile_img').hide();
        $('.review_slider_style_2 .review_author').css({
            "padding": "0px 0px",
            "width": "65%"
        });
        $('.review_slider_style_2 .review_stars').css({
            "padding": "0px 0px"
        });
    }
    var review_shadow_option = $('input[name="review_shadow_option"]:checked').val();
    if (review_shadow_option == 'yes') {
        $('.review_slider_style_1 .review_block, .review_slider_style_3 .review_block, .review_slider_style_2 .review_block, .review_slider_style_4 .review_section').css({
            "box-shadow": "0px 0px 15px rgb(0 0 0 / 15%)"
        })
    } else {
        $('.review_slider_style_1 .review_block, .review_slider_style_3 .review_block, .review_slider_style_2 .review_block, .review_slider_style_4 .review_section').css({
            "box-shadow": "none"
        })
    }
    
});

$(".six_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 2,
            nav: false,
        },
        1000: {
            items: 6,
        }
    }
});

$(".five_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 2,
            nav: false,
        },
        1000: {
            items: 5,
        }
    }
});

$(".four_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 2,
            nav: false,
        },
        1000: {
            items: 4,
        }
    }
});
$(".six_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 2,
            nav: false,
        },
        1000: {
            items: 6,
        }
    }
});
$(".five_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 2,
            nav: false,
        },
        1000: {
            items: 5,
        }
    }
});
$(".two_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 1,
            nav: false,
        },
        1000: {
            items: 2,
        }
    }
});

$(".three_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 1,
            nav: false,
        },
        1000: {
            items: 3,
        }
    }
});

$(".one_slider").owlCarousel({
    responsive: {
        0: {
            items: 1,
            nav: false,
        },
        600: {
            items: 1,
            nav: false,
        },
        1000: {
            items: 1,
        }
    }
});

// End Here

// Buttons Start Here

$('#button_style').change(function () {
    if ($('#button_style option:selected').val() == '0') {
        $('.button_hover_style').hide();
    } else {
        $('.button_hover_style').show();
        if ($('#button_style option:selected').val() == '1') {
            $('.buttons_div > a').addClass('button_style_1').removeClass('button_style_2')
        } else {
            $('.buttons_div > a').addClass('button_style_2').removeClass('button_style_3')
        }
    }
});
$('#button_alig').change(function () {
    if ($('#button_alig option:selected').val() == 'center') {
        $('.buttons_div').addClass('text-center').removeClass('text-left text-right');
    } else if($('#button_alig option:selected').val() == 'left'){
        $('.buttons_div').addClass('text-left').removeClass('text-center text-right');
    }else{
        $('.buttons_div').addClass('text-right').removeClass('text-left text-center');
    }
});


$('.image_scroller_popup .customization_save_button').click(function () {
    var image_scroll_img_spacing = $('input[name="button_hover"]:checked').val();
    if (image_scroll_img_spacing == 'yes') {
        $('.buttons_div > a').addClass('button_style_1').removeClass('button_style_2')
    } else {

    }
});

$('#button_action').change(function () {
    if ($('#button_action option:selected').val() == '0') {
        $('.button_action_link, .button_action_call, .button_action_download').hide();
    } else if ($('#button_action option:selected').val() == '1') {
        $('.button_action_link').show();
        $('.button_action_call, .button_action_download').hide();
    } else if ($('#button_action option:selected').val() == '2') {
        $('.button_action_call').show();
        $('.button_action_link, .button_action_download').hide();
    } else {
        $('.button_action_download').show();
        $('.button_action_link, .button_action_call').hide();
    }
});

// End Here


// Gallery

var datanum = 0;
var $popimg = $('#popimg');
var imgclone = $(".light-img").clone();
$('document').ready(function () {
    $('.light-img').click(function () {
        datanum = $(this).data('num');
        var imgsrc = $(this).attr('src');
        $('#lightbox').fadeIn(800);
        $popimg.attr('src', imgsrc);
        $('#lightbox').css('display', 'block');

    })
})

$('#prev').click(function () {
    --datanum;
    if (datanum < 0) {
        datanum = imgclone.length - 1;
    }
    $popimg.slideDown(3000);
    $popimg.attr('src', imgclone[datanum].src);
})
$('#next').click(function () {
    ++datanum;
    if (datanum > 3) {
        datanum = imgclone.length - 10;
    }
    $popimg.attr('src', imgclone[datanum].src);
})
$('#close').click(function () {
    $('#lightbox').css('display', 'none');
})


// End Here


// Store Module

$('.filter_button').click(function () {
    $('.store_sidebar').css({'transform' : 'translate(0px)'})
});
$('.store_sidebar .fa-times').click(function () {
    $('.store_sidebar').css({'transform' : 'translate(-260px)'})
});
$('.cart_open_button').click(function () {
    $('.cart_block').css({'transform' : 'translate(0px, 0px)'})
});
$('.cart_close_button').click(function () {
    $('.cart_block').css({'transform' : 'translate(100%, 0px)'})
});
// End Here

//owl dots in mobile devices 

$(document).ready(function(){
var deviceWidth=$(window).width();
if(deviceWidth<=800){	
$("body").append("<style>.owl-theme .owl-nav.disabled+.owl-dots { display:none !important }</style>");
}
});	

// end here