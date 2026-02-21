<?php
session_start();
?>
<!DOCTYPE html>
<html>
<head>
    <title>JSTC - Home</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<nav>
    <ul>
        <?php if(isset($_SESSION['student_name'])): ?>
            <li>Welcome, <?php echo $_SESSION['student_name']; ?></li>
            <li><a href="logout.php">Logout</a></li>
        <?php else: ?>
            <li><a href="signin.php">Sign In</a></li>
            <li><a href="signup.php">Sign Up</a></li>
        <?php endif; ?>
    </ul>
</nav>

<h1>JSTC Home Page</h1>

</body>
</html>
