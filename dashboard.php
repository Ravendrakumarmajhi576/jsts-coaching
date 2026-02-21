<?php
session_start();
if (!isset($_SESSION['student_id'])) {
    header("Location: signin.php");
    exit();
}
?>

<h2>Welcome <?php echo $_SESSION['student_name']; ?></h2>
<a href="logout.php">Logout</a>
