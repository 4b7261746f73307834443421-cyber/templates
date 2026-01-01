<?php
include dirname(dirname(__FILE__)).'/mail.php';

error_reporting (E_ALL ^ E_NOTICE);

$post = (!empty($_POST)) ? true : false;

if($post){
	$name = stripslashes($_POST['name']);
	$email = trim($_POST['email']);
	$phone = stripslashes($_POST['phone']);
	$amount = stripslashes($_POST['amount']);
	$date = stripslashes($_POST['date']);
	$time = stripslashes($_POST['time']);

	$message = "phone:".$phone.";amount:".$amount.";date:".$date.";time:".$time;


	$mail = mail(CONTACT_FORM, $phone, $message, 
	     "From: ".$name." <".$email.">\r\n"
	    ."Reply-To: ".$email."\r\n"
	    ."X-Mailer: PHP/" . phpversion());


	if($mail){
		echo 'ok';
	}

}
?>