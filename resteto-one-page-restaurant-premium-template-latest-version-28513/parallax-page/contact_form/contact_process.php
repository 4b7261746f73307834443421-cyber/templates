<?php

include dirname(dirname(__FILE__)).'/mail.php';

error_reporting (E_ALL ^ E_NOTICE);

$post = (!empty($_POST)) ? true : false;

if($post){
	$name = stripslashes($_POST['name']);
	$email = trim($_POST['email']);
	$phone = stripslashes($_POST['phone']);
	$amount = stripslashes($_POST['amount']);
	$time = stripslashes($_POST['time']);
	$date = stripslashes($_POST['date']);





	$mail = mail(CONTACT_FORM, $phone, $amount, $time, $date,
	     "From: ".$name." <".$email.">\r\n"
	    ."Reply-To: ".$email."\r\n"
	    ."X-Mailer: PHP/" . phpversion());


	if($mail){
		echo 'OK';
	}

}
?>