<?php
session_start();

$username = $_POST['username'];
$password = $_POST['password'];

$user_benar = "admin";
$pass_benar = "123456";

if (($username == $user_benar && $password == $pass_benar)) {
    $_SESSION['login'] = true;
    $_SESSION['username'] = $username;
    header("Location: dashboard.php");
    exit;
} else {
    echo "<script>
        alert('Username/Email atau password salah');
        window.location='index.php';
    </script>";
}
