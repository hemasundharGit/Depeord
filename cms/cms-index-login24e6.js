// JavaScript Document
function validate_form(){
	var username=$('#username').val().replace(/ /g,'');
	var passwordtxt=$('#password').val().replace(/ /g,'');
	var security_code=$('#security_code').val().replace(/ /g,'');
	var logincount=$('#logincount').val();
	var validLogForm=true;
	if(security_code==''||security_code=='Security Code'){
		$('#security_code').css('border-color','#cc0000');
		validLogForm=false;
	}else{
		$('#security_code').css('border-color','');
	}

	if(username==""){
		$('#username').css('border-color','#cc0000');
		validLogForm=false;
	}else{
		$('#username').css('border-color','');
	}
	if(passwordtxt==""){
		$('#password').css('border-color','#cc0000');
		$("#passworddiv").addClass("passworddiv-validation");
		validLogForm=false;
	}else{
		$('#password').css('border-color','');
		$("#passworddiv").removeClass("passworddiv-validation");
	}
	if(validLogForm==true){
		$('#verifyHuman').val('shift$%123');
		return true;
	}else{
		return false;
	}
} 
function validateEmail(elementValue){var emailPattern = /^[a-zA-Z0-9._]+[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,4}$/;return emailPattern.test(elementValue);}   
function forgotpassmailshow(){
	$('#getbox2').hide();
	$('#textfield1').hide();
	$('#textfield2').hide();
	$('#textfield3').hide();
	$('#LoginLi').hide();
	$('#email').show();
	$('#subm').show();
	$('#canc').show();
}
function forgotpassmailhide(){
	$('#getbox2').show();
	$('#textfield1').show();
	$('#textfield2').show();
	$('#textfield3').show();
	$('#LoginLi').show();
	$('#email').hide();
	$('#subm').hide();
	$('#canc').hide();
	$('#lmsusernameerr').hide();
	$('#lmsusernameerr2').hide();
	$('#lmsusernameerr3').hide();
}
function new_captcha(){
	var c_currentTime = new Date();
	var c_miliseconds = c_currentTime.getTime();
	document.getElementById('captcha').src = '../captcha/image-lms.php?x='+ c_miliseconds;
}
function LmsUserforgot(){
	var activeTab=$('#hiddenactiveval').val();
	if(activeTab==1){
		sendUserMail();
	}
	if(activeTab==2){
		sendAdminMail();
	}
}

function sendUserMail(){
	var username=$("#lmsusername").val();
	if(username!="" &&  username=="Enter Your Registered Email"){
		$("#lmsusername").css('border-color', '#CC0000');
		return false;
	} else if(validateEmail(username)===false){
		$("#lmsusername").css('border-color', '#CC0000');
		var text="<span style='color:#CC0000; font-size:14px'>Please enter valid email.</span>";
		$('#loading').show();
		$('#loading').html(text);
		setTimeout(function(){$('#loading').hide();},4000);
		return false;
	} else {
		document.getElementById('loading').innerHTML='<img src="nwbimages/loading-bar.gif"/>';
		$.ajax({
			type: "POST",
			url: "forgotpasswordcmsuser-id70-v1.php",
			data: {username:username,source:'lms'},
			cache: false,
			success: function(val){
				document.getElementById('loading').innerHTML='';
				if(val==1) {
					var text="<span style='color:green; font-size:14px'>Details has been sent to mail successfully</span>";
					$('#loading').show();
					$('#loading').html(text);
					setTimeout(function(){$('#loading').hide();},4000);
				} else {
					$("#lmsusername").css('border-color', '#CC0000');
					var text="<span style='color:#CC0000; font-size:14px'>No user exists with this email.</span>";
					$('#loading').show();
					$('#loading').html(text);
					setTimeout(function(){$('#loading').hide();},4000);
				}
			document.getElementById('lmsusername').value='Enter Your Registered Email';
			}
		});	
	}
}
function sendAdminMail(){
	document.getElementById('loading').innerHTML='<img src="nwbimages/loading-bar.gif"/>';
	var username="admin";
	$.ajax({
		type: "POST",
		url: "forgotpasswordcmsuser-id70-v1.php",
		data: {username:username,source:'lms'},
		cache: false,
		success: function(val){
			document.getElementById('loading').innerHTML='';
			if(val==1) {
				var text="<span style='color:green; font-size:14px'>Details has been sent to mail successfully</span>";
				$('#loading').show();
				$('#loading').html(text);
				setTimeout(function(){$('#loading').hide();},4000);
			} else {
				var text="<span style='color:#CC0000; font-size:14px'>No user exists with this email.</span>";
				$('#loading').show();
				$('#loading').html(text);
			}
			document.getElementById('lmsusername').value='Enter Your Registered Email';
		}
	});	
}
function radiobtnactive(id){
	if(id==2){
		$("#hiddenactiveval").val('2');
	}	
	if(id==1){
		$("#hiddenactiveval").val('1');	}
}