<?php
session_start();
include "config.php";

if(isset($_POST['signup'])){
    $fullname = $_POST['fullname'];
    $email = $_POST['email'];
    $mobile = $_POST['mobile'];
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    // Check if user exists
    $stmt = $conn->prepare("SELECT * FROM students WHERE email=?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if($result->num_rows > 0){
        $error = "User already exists with this email.";
    } else {
        $stmt = $conn->prepare("INSERT INTO students (fullname, email, mobile, password) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", $fullname, $email, $mobile, $password);
        if($stmt->execute()){
            $_SESSION['student_name'] = $fullname;
            $_SESSION['student_id'] = $conn->insert_id;
            header("Location: index.php");
            exit();
        } else {
            $error = "Error registering user.";
        }
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Student Sign Up - JSTC</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<section class="auth-section">
    <div class="auth-box">
        <h2>Create Account</h2>

        <?php if(isset($error)) echo "<p style='color:red;'>$error</p>"; ?>

        <form method="POST">
            <input type="text" name="fullname" placeholder="Full Name" required>
            <input type="email" name="email" placeholder="Email" required>
            <input type="text" name="mobile" placeholder="Mobile Number" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit" name="signup">Register</button>
        </form>

        <p>Already have an account? <a href="signin.php">Sign In</a></p>
    </div>
</section>

</body>
</html>
