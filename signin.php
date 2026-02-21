<!-- 
// session_start();
// include "config.php";

// if ($_SERVER["REQUEST_METHOD"] == "POST") {

//     $email = $_POST['email'];
//     $password = $_POST['password'];

//     $stmt = $conn->prepare("SELECT id,fullname,password FROM students WHERE email=?");
//     $stmt->bind_param("s", $email);
//     $stmt->execute();
//     $result = $stmt->get_result();

//     if ($result->num_rows == 1) {

//         $user = $result->fetch_assoc();

//         if (password_verify($password, $user['password'])) {

//             $_SESSION['student_id'] = $user['id'];
//             $_SESSION['student_name'] = $user['fullname'];

//             header("Location: index.php");
//             exit();
//         } else {
//             echo "<script>alert('Wrong Password');</script>";
//         }
//     } else {
//         echo "<script>alert('User Not Found');</script>";
//     }
// }
// 

<h2>Student Sign In</h2>

<form method="POST">
    <input type="email" name="email" placeholder="Email" required><br><br>
    <input type="password" name="password" placeholder="Password" required><br><br>
    <button type="submit">Login</button>
</form>

<a href="signup.php">Create Account</a> -->



<?php
session_start();
include "config.php";

if(isset($_POST['login'])){
    $email = $_POST['email'];
    $password = $_POST['password'];

    $stmt = $conn->prepare("SELECT * FROM students WHERE email=?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if($result->num_rows == 1){
        $row = $result->fetch_assoc();
        if(password_verify($password, $row['password'])){
            $_SESSION['student_id'] = $row['id'];
            $_SESSION['student_name'] = $row['fullname'];
            header("Location: index.php");
            exit();
        } else {
            $error = "Wrong Password";
        }
    } else {
        $error = "User Not Found";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Student Sign In - JSTC</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<section class="auth-section">
    <div class="auth-box">
        <h2>Student Login</h2>

        <?php if(isset($error)) echo "<p style='color:red;'>$error</p>"; ?>

        <form method="POST">
            <input type="email" name="email" placeholder="Email" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit" name="login">Login</button>
        </form>

        <p>Don't have an account? <a href="signup.php">Sign Up</a></p>
    </div>
</section>

</body>
</html>
